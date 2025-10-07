import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// ✅ FIX: The CSS is now embedded directly into this component as a StyleProvider
// to resolve the file path error. This removes the need for an external CSS file.
const StyleProvider = () => {
  const css = `
    .courses-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      font-family: sans-serif;
    }
    .page-title {
      font-size: 2.5rem;
      font-weight: bold;
      margin-bottom: 2rem;
      color: #111827;
    }
    .courses-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
    }
    .course-card-link {
      text-decoration: none;
      color: inherit;
    }
    .course-card {
      background-color: #fff;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .course-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    }
    .course-card-content {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
    .course-category {
      color: #3b82f6;
      font-weight: 600;
      margin-bottom: 0.5rem;
      display: block;
    }
    .course-title {
      font-size: 1.25rem;
      font-weight: bold;
      margin-bottom: 0.5rem;
    }
    .course-description {
      flex-grow: 1;
      color: #6b7280;
    }
    .course-meta {
      display: flex;
      justify-content: space-between;
      margin-top: 1.5rem;
      color: #6b7280;
      font-size: 0.9rem;
    }
    .loading-container, .error-container {
      padding: 2rem;
      text-align: center;
      font-size: 1.2rem;
    }
  `;
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.innerHTML = css;
    document.head.appendChild(styleElement);
    return () => {
      document.head.removeChild(styleElement);
    };
  }, [css]);
  return null;
};


const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/courses');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        // This handles both response structures {success: true, courses: []} and {courses: []}
        setCourses(data.courses || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (loading) return <div className="loading-container">Loading courses...</div>;
  if (error) return <div className="error-container">Error: {error}</div>;

  return (
    <>
      <StyleProvider />
      <div className="courses-page">
        <h1 className="page-title">Explore Our Courses</h1>
        <div className="courses-grid">
          {courses.length > 0 ? (
            courses.map(course => (
              <Link to={`/courses/${course._id}`} key={course._id} className="course-card-link">
                <div className="course-card">
                  <div className="course-card-content">
                    <span className="course-category">{course.category}</span>
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-description">{course.description}</p>
                    <div className="course-meta">
                      <span>{course.difficulty}</span>
                      <span>{course.duration}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p>No courses available at the moment. Please check back later!</p>
          )}
        </div>
      </div>
    </>
  );
};

export default CoursesPage;


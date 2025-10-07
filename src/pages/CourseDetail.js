import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

// --- Style Component ---
// This component injects all the CSS needed for the entire page,
// including the sidebar and content area, directly into the document.
const StyleProvider = () => {
  const css = `
    .course-detail-layout {
      display: flex;
      min-height: 100vh;
      font-family: sans-serif;
      background-color: #f9fafb;
    }
    /* --- Sidebar Styles --- */
    .course-sidebar {
      width: 320px;
      flex-shrink: 0;
      background-color: #ffffff;
      border-right: 1px solid #e5e7eb;
      padding: 1.5rem;
      overflow-y: auto;
      height: calc(100vh - 60px); /* Adjust based on your navbar height */
    }
    .sidebar-course-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #111827;
      margin-bottom: 1.5rem;
    }
    .module-section {
      margin-bottom: 2rem;
    }
    .module-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: #374151;
      margin-bottom: 0.75rem;
    }
    .lesson-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .lesson-button {
      width: 100%;
      text-align: left;
      padding: 0.75rem 1rem;
      border: none;
      background-color: #f3f4f6;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.9rem;
      color: #374151;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    .lesson-button:hover {
      background-color: #e5e7eb;
    }
    .lesson-button.active {
      background-color: #3b82f6;
      color: #ffffff;
      font-weight: 500;
    }
    .no-lessons {
      font-style: italic;
      color: #9ca3af;
      font-size: 0.8rem;
      padding: 0.5rem 1rem;
    }
    
    /* --- Content Area Styles --- */
    .lesson-content-area {
      flex: 1;
      padding: 2rem;
      overflow-y: auto;
    }
    .lesson-content-container {
      background-color: #ffffff;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
      height: 100%;
    }
    .welcome-message {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #6b7280;
      height: 100%;
    }
    .welcome-message h2 {
      font-size: 1.75rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }
    .lesson-title {
      font-size: 2.25rem;
      font-weight: 800;
      color: #111827;
      margin-bottom: 1.5rem;
      border-bottom: 1px solid #e5e7eb;
      padding-bottom: 1rem;
    }
    .lesson-body p {
      line-height: 1.6;
      margin-bottom: 1em;
    }
    .loading-container, .error-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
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
  }, []);
  return null;
};


// --- Child Components ---

const CourseSidebar = ({ courseTitle, modules, onLessonClick, activeLessonId }) => (
  <aside className="course-sidebar">
    <h2 className="sidebar-course-title">{courseTitle}</h2>
    <nav className="module-nav">
      {modules && modules.length > 0 ? (
        modules.map((module) => (
          <div key={module._id || module.title} className="module-section">
            <h3 className="module-title">{module.title}</h3>
            <ul className="lesson-list">
              {module.lessons && module.lessons.length > 0 ? (
                module.lessons.map((lesson) => (
                  <li key={lesson._id || lesson.title}>
                    <button
                      onClick={() => onLessonClick(lesson)}
                      className={`lesson-button ${activeLessonId === lesson._id ? 'active' : ''}`}
                    >
                      {lesson.title}
                    </button>
                  </li>
                ))
              ) : (
                <li className="no-lessons">No lessons in this module.</li>
              )}
            </ul>
          </div>
        ))
      ) : (
        <p>No modules found for this course.</p>
      )}
    </nav>
  </aside>
);

const LessonContent = ({ lesson }) => {
  if (!lesson) {
    return (
      <main className="lesson-content-area">
        <div className="lesson-content-container welcome-message">
          <h2>Welcome to the course!</h2>
          <p>Please select a lesson from the sidebar to get started.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="lesson-content-area">
      <div className="lesson-content-container">
        <h1 className="lesson-title">{lesson.title}</h1>
        <div 
          className="lesson-body"
          dangerouslySetInnerHTML={{ __html: lesson.content?.html || '<p>This lesson has no content yet.</p>' }} 
        />
      </div>
    </main>
  );
};


// --- Main Page Component ---

const CourseDetail = () => {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!courseId) return;
    setLoading(true);
    const fetchCourseDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/courses/${courseId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch course details.');
        }
        const data = await response.json();
        const courseData = data.course || data;
        setCourse(courseData);

        if (courseData?.modules?.[0]?.lessons?.[0]) {
          setSelectedLesson(courseData.modules[0].lessons[0]);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourseDetails();
  }, [courseId]);

  if (loading) return <div className="loading-container">Loading Course...</div>;
  if (error) return <div className="error-container">Error: {error}</div>;
  if (!course) return <div className="loading-container">Course not found.</div>;

  return (
    <>
      <StyleProvider />
      <div className="course-detail-layout">
        <CourseSidebar
          courseTitle={course.title}
          modules={course.modules}
          onLessonClick={setSelectedLesson}
          activeLessonId={selectedLesson?._id}
        />
        <LessonContent lesson={selectedLesson} />
      </div>
    </>
  );
};

export default CourseDetail;


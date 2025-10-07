import React from 'react';

// The CSS styles are now embedded directly into the component as a separate
// component to resolve the import error. This makes the component self-contained.
const SidebarStyles = () => (
  <style>{`
    .course-sidebar {
      width: 320px;
      flex-shrink: 0; /* Prevents the sidebar from shrinking */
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
      background-color: #3b82f6; /* Blue for active lesson */
      color: #ffffff;
      font-weight: 500;
    }

    .no-lessons {
      font-style: italic;
      color: #9ca3af;
      font-size: 0.8rem;
      padding: 0.5rem 1rem;
    }
  `}</style>
);


const CourseSidebar = ({ courseTitle, modules, onLessonClick, activeLessonId }) => {
  return (
    // React Fragments (<> ... </>) allow us to return multiple elements
    <>
      <SidebarStyles />
      <aside className="course-sidebar">
        <h2 className="sidebar-course-title">{courseTitle}</h2>
        <nav className="module-nav">
          {modules && modules.length > 0 ? (
            modules.map((module) => (
              <div key={module._id} className="module-section">
                <h3 className="module-title">{module.title}</h3>
                <ul className="lesson-list">
                  {module.lessons && module.lessons.length > 0 ? (
                    module.lessons.map((lesson) => (
                      <li key={lesson._id}>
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
    </>
  );
};

export default CourseSidebar;


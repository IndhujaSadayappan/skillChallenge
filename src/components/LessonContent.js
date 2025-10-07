import React from 'react';

// Styles are embedded here to make the component self-contained and fix the import error.
const ContentStyles = () => (
  <style>{`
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

    /* Basic styling for content that comes from HTML */
    .lesson-body h1, .lesson-body h2, .lesson-body h3 {
      margin-top: 1.5em;
      margin-bottom: 0.5em;
      font-weight: 600;
    }

    .lesson-body p {
      line-height: 1.6;
      margin-bottom: 1em;
    }

    .lesson-body code {
      background-color: #f3f4f6;
      padding: 0.2em 0.4em;
      border-radius: 4px;
      font-family: monospace;
    }

    .lesson-body pre {
      background-color: #1f2937;
      color: #f9fafb;
      padding: 1em;
      border-radius: 8px;
      overflow-x: auto;
    }
  `}</style>
);


const LessonContent = ({ lesson }) => {
  // If no lesson is selected, show a welcome/prompt message
  if (!lesson) {
    return (
      <>
        <ContentStyles />
        <div className="lesson-content-container welcome-message">
          <h2>Welcome to the course!</h2>
          <p>Please select a lesson from the sidebar to get started.</p>
        </div>
      </>
    );
  }

  // If a lesson is selected, display its content
  return (
    <>
      <ContentStyles />
      <div className="lesson-content-container">
        <h1 className="lesson-title">{lesson.title}</h1>
        {/* WARNING: Using dangerouslySetInnerHTML can be risky if the content isn't sanitized.
          Only use this if you trust the source of your HTML content (e.g., it's written by admins).
        */}
        <div 
          className="lesson-body"
          dangerouslySetInnerHTML={{ __html: lesson.content }} 
        />
      </div>
    </>
  );
};

export default LessonContent;


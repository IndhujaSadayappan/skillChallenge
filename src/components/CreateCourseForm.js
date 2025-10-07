import React, { useState, useEffect, useContext } from 'react';

// --- AuthContext Simulation ---
// This placeholder simulates your AuthContext to resolve import errors in this isolated environment.
// In your actual project, you should DELETE this section and use the import for your real context file, like so:
// import { useAuth } from '../context/AuthContext';
const AuthContext = React.createContext();
const useAuth = () => useContext(AuthContext);
const AuthProvider = ({ children }) => {
    const value = { token: localStorage.getItem("authToken") };
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// --- Style Component ---
// This component injects all the CSS needed for the new UI directly into the page.
const StyleProvider = () => {
  const css = `
    :root {
      --primary-color: #3b82f6;
      --primary-hover: #2563eb;
      --danger-color: #ef4444;
      --card-bg: #ffffff;
      --body-bg: #f9fafb;
      --border-color: #e5e7eb;
      --text-primary: #111827;
      --text-secondary: #6b7280;
    }
    .course-form-container { max-width: 1000px; margin: 2rem auto; font-family: sans-serif; }
    .main-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 0.75rem; padding: 2rem; }
    .main-card h1 { font-size: 1.75rem; font-weight: 700; color: var(--text-primary); }
    .main-card p { font-size: 1rem; color: var(--text-secondary); margin-top: 0.5rem; }
    .form-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 1.5rem; margin-top: 2rem; }
    @media (min-width: 768px) { .form-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .form-grid { grid-template-columns: repeat(3, 1fr); } }
    .form-group { display: flex; flex-direction: column; }
    .label { font-size: 0.9rem; font-weight: 600; color: #374151; margin-bottom: 0.5rem; }
    .input, .textarea, .select {
      width: 100%; padding: 0.75rem 1rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;
      box-sizing: border-box; transition: all 0.2s;
    }
    .input:focus, .textarea:focus, .select:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(59,130,246,0.2); }
    .textarea { min-height: 120px; resize: vertical; grid-column: 1 / -1; } /* Spans full width */
    .modules-section { margin-top: 2.5rem; }
    .modules-section h2 { font-size: 1.5rem; font-weight: 700; color: var(--text-primary); margin-bottom: 1rem; }
    .module-card { background: #f9fafb; border: 1px solid var(--border-color); border-radius: 0.75rem; margin-bottom: 1.5rem; }
    .module-header { display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-color); }
    .module-title { font-size: 1.1rem; font-weight: 600; }
    .module-content { padding: 1.5rem; }
    .lesson-card { background: var(--card-bg); border: 1px solid var(--border-color); border-left: 4px solid var(--primary-color); padding: 1.5rem; border-radius: 0.5rem; margin-top: 1rem; }
    .quiz-section { margin-top: 1rem; }
    .quiz-question-card { background: #eef2ff; border: 1px solid #c7d2fe; padding: 1rem; border-radius: 0.5rem; margin-top: 1rem; }
    .btn {
      padding: 0.75rem 1.5rem; border: 1px solid transparent; border-radius: 0.5rem; font-size: 1rem;
      font-weight: 600; cursor: pointer; transition: all 0.2s;
    }
    .btn-primary { background-color: var(--primary-color); color: white; }
    .btn-primary:hover { background-color: var(--primary-hover); }
    .btn-outline { background-color: white; border-color: #d1d5db; color: #374151; }
    .btn-outline:hover { background-color: #f9fafb; }
    .btn-ghost { background: transparent; border: none; color: var(--text-secondary); padding: 0.5rem; }
    .btn-ghost:hover { background: #f3f4f6; }
    .btn-secondary { background-color: #e5e7eb; color: #374151; }
    .form-actions { display: flex; gap: 0.75rem; margin-top: 2rem; }
    .alert { padding: 1rem; border-radius: 0.5rem; margin-top: 2rem; border: 1px solid; }
    .alert-error { background-color: #fee2e2; border-color: var(--danger-color); color: #991b1b; }
    .alert-error h4 { font-weight: 700; }
    .alert-success { background-color: #dcfce7; border-color: #4ade80; color: #166534; }
    .alert-success h4 { font-weight: 700; }
  `;
  useEffect(() => {
    const styleEl = document.createElement('style');
    styleEl.innerHTML = css;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);
  return null;
};

const CreateCourseForm = ({ onCourseCreated, onCancel }) => {
  const { token } = useAuth(); 

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [category, setCategory] = useState('Web Development');
  const [duration, setDuration] = useState('');
  const [modules, setModules] = useState([]);
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleAddModule = () => setModules([...modules, { title: '', description: '', order: modules.length + 1, lessons: [] }]);
  const handleRemoveModule = (moduleIndex) => setModules(modules.filter((_, i) => i !== moduleIndex));
  const handleModuleChange = (moduleIndex, field, value) => {
    const newModules = [...modules];
    newModules[moduleIndex][field] = value;
    setModules(newModules);
  };

  const handleAddLesson = (moduleIndex) => {
    const newModules = [...modules];
    newModules[moduleIndex].lessons.push({ title: '', type: 'lesson', order: newModules[moduleIndex].lessons.length + 1, content: { html: '' }, quiz: { questions: [] } });
    setModules(newModules);
  };
  const handleRemoveLesson = (moduleIndex, lessonIndex) => {
    const newModules = [...modules];
    newModules[moduleIndex].lessons = newModules[moduleIndex].lessons.filter((_, i) => i !== lessonIndex);
    setModules(newModules);
  };
  const handleLessonChange = (moduleIndex, lessonIndex, field, value) => {
    const newModules = [...modules];
    const lesson = newModules[moduleIndex].lessons[lessonIndex];
    if (field === 'type') {
      lesson.content = {}; lesson.quiz = { questions: [] }; lesson.coding = {};
    }
    if (field.startsWith('content.')) {
      lesson.content[field.split('.')[1]] = value;
    } else {
      lesson[field] = value;
    }
    setModules(newModules);
  };
  
  const handleAddQuestion = (moduleIndex, lessonIndex) => {
    const newModules = [...modules];
    const quiz = newModules[moduleIndex].lessons[lessonIndex].quiz;
    if (!quiz.questions) quiz.questions = [];
    quiz.questions.push({ question: '', options: ['', '', '', ''], correct: 0 });
    setModules(newModules);
  };

  const handleQuestionChange = (moduleIndex, lessonIndex, qIndex, field, value) => {
    const newModules = [...modules];
    newModules[moduleIndex].lessons[lessonIndex].quiz.questions[qIndex][field] = value;
    setModules(newModules);
  };

  const handleOptionChange = (moduleIndex, lessonIndex, qIndex, optIndex, value) => {
    const newModules = [...modules];
    newModules[moduleIndex].lessons[lessonIndex].quiz.questions[qIndex].options[optIndex] = value;
    setModules(newModules);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ message: '', type: '' });
    if (!title || !description || !category || !duration) {
        setFeedback({ message: 'Please provide all required course fields.', type: 'error' });
        return;
    }
    setIsLoading(true);
    if (!token) {
      setFeedback({ message: 'Authorization error. You must be logged in.', type: 'error' });
      setIsLoading(false);
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/api/admin/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ title, description, difficulty, category, duration, modules }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'An unexpected error occurred.');
      setFeedback({ message: `Success! Course "${data.course.title}" created.`, type: 'success' });
      if (onCourseCreated) setTimeout(onCourseCreated, 1500);
    } catch (error) {
      setFeedback({ message: error.message, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <StyleProvider />
      <div className="course-form-container">
        <form onSubmit={handleSubmit}>
          <div className="main-card">
            <h1>Create a New Course</h1>
            <p>Fill in the details below and add your modules and lessons.</p>
            <div className="form-grid">
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="label" htmlFor="title">Course Title</label>
                <input className="input" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="label" htmlFor="description">Course Description</label>
                <textarea className="textarea" id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="label" htmlFor="difficulty">Difficulty</label>
                <select className="select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <div className="form-group">
                <label className="label" htmlFor="category">Category</label>
                <input className="input" id="category" value={category} onChange={(e) => setCategory(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="label" htmlFor="duration">Duration</label>
                <input className="input" id="duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="modules-section">
            <h2>Modules</h2>
            {modules.map((module, moduleIndex) => (
              <div key={moduleIndex} className="module-card">
                <div className="module-header">
                  <span className="module-title">Module {moduleIndex + 1}: {module.title || 'New Module'}</span>
                  <button type="button" className="btn btn-ghost" onClick={() => handleRemoveModule(moduleIndex)}>🗑️</button>
                </div>
                <div className="module-content">
                  <div className="form-grid" style={{gridTemplateColumns: '1fr'}}>
                    <div className="form-group">
                      <label className="label">Module Title</label>
                      <input className="input" value={module.title} onChange={(e) => handleModuleChange(moduleIndex, 'title', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="label">Module Description</label>
                      <textarea className="textarea" value={module.description} onChange={(e) => handleModuleChange(moduleIndex, 'description', e.target.value)} />
                    </div>
                  </div>

                  <div className="lessons-section">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <div key={lessonIndex} className="lesson-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                          <p style={{ fontWeight: '600' }}>Lesson {lessonIndex + 1}: {lesson.title || 'New Lesson'}</p>
                          <button type="button" className="btn btn-ghost" onClick={() => handleRemoveLesson(moduleIndex, lessonIndex)}>🗑️</button>
                        </div>
                        <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                          <div className="form-group">
                            <label className="label">Lesson Title</label>
                            <input className="input" value={lesson.title} onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'title', e.target.value)} />
                          </div>
                          <div className="form-group">
                            <label className="label">Lesson Type</label>
                            <select className="select" value={lesson.type} onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'type', e.target.value)}>
                              <option value="lesson">Text Lesson</option>
                              <option value="video">Video</option>
                              <option value="quiz">Quiz</option>
                              <option value="coding">Coding Challenge</option>
                            </select>
                          </div>
                        </div>

                        {lesson.type === 'lesson' && <div className="form-group"><label className="label">Lesson Content (HTML)</label><textarea className="textarea" value={lesson.content.html || ''} onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'content.html', e.target.value)} rows={5} /></div>}
                        {lesson.type === 'video' && <div className="form-group"><label className="label">Video URL</label><input className="input" value={lesson.content.videoUrl || ''} onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'content.videoUrl', e.target.value)} /></div>}
                        {lesson.type === 'quiz' && (
                          <div className="quiz-section">
                            <h4 style={{ fontWeight: '600', marginBottom: '1rem' }}>Quiz Questions</h4>
                            {lesson.quiz.questions?.map((q, qIndex) => (
                              <div key={qIndex} className="quiz-question-card">
                                <div className="form-group">
                                    <label className="label">Question {qIndex + 1}</label>
                                    <input className="input" value={q.question} onChange={(e) => handleQuestionChange(moduleIndex, lessonIndex, qIndex, 'question', e.target.value)} />
                                </div>
                                <label className="label">Options</label>
                                {q.options.map((opt, optIndex) => <input key={optIndex} className="input" style={{ marginBottom: '0.5rem' }} value={opt} onChange={(e) => handleOptionChange(moduleIndex, lessonIndex, qIndex, optIndex, e.target.value)} />)}
                                <div className="form-group" style={{marginTop: '1rem'}}>
                                    <label className="label">Correct Answer</label>
                                    <select className="select" value={q.correct} onChange={(e) => handleQuestionChange(moduleIndex, lessonIndex, qIndex, 'correct', parseInt(e.target.value))}>
                                      {q.options.map((_, optIndex) => <option key={optIndex} value={optIndex}>Option {optIndex + 1}</option>)}
                                    </select>
                                </div>
                              </div>
                            ))}
                            <button type="button" className="btn btn-outline" onClick={() => handleAddQuestion(moduleIndex, lessonIndex)} style={{ marginTop: '1rem' }}>+ Add Question</button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <button type="button" className="btn btn-outline" onClick={() => handleAddLesson(moduleIndex)} style={{ marginTop: '1rem' }}>+ Add Lesson</button>
                </div>
              </div>
            ))}
             <button type="button" className="btn btn-secondary" onClick={handleAddModule}>+ Add New Module</button>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={isLoading}>{isLoading ? 'Creating...' : 'Create Course'}</button>
          </div>
        </form>

        {feedback.message && (
          <div className={`alert alert-${feedback.type === 'error' ? 'error' : 'success'}`}>
            <h4>{feedback.type === 'error' ? 'Error' : 'Success'}</h4>
            <p>{feedback.message}</p>
          </div>
        )}
      </div>
    </>
  );
};

// This wrapper provides the simulated AuthContext to the form.
const CreateCourseFormWithProvider = (props) => (
    <AuthProvider>
        <CreateCourseForm {...props} />
    </AuthProvider>
);

export default CreateCourseFormWithProvider;


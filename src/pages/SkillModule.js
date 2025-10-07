"use client";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const SkillModule = () => {
  const { skillId, moduleSlug } = useParams();
  const { user } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const [skill, setSkill] = useState(null);
  const [currentModule, setCurrentModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [quizData, setQuizData] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const fetchSkill = async () => {
      if (!skillId || !moduleSlug || skillId === "undefined" || moduleSlug === "undefined") {
        setError("Invalid skill or module. Please check your URL or navigation.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const url = `http://localhost:5000/api/skills/${skillId}/${moduleSlug}`;
        const res = await fetch(url, { credentials: "include" });
        const data = await res.json();

        if (data.success) {
          setSkill(data.skill);
          setCurrentModule(data.module);
        } else {
          setError(data.message || "Failed to fetch skill");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching data");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchSkill();
  }, [skillId, moduleSlug, user]);

  useEffect(() => {
    const fetchQuiz = async () => {
      if (currentStep === 2 && currentModule?.content?.quiz?.externalApi) {
        try {
          const res = await fetch(currentModule.content.quiz.externalApi);
          const data = await res.json();
          if (data.response_code === 0) {
            setQuizData(data.results);
          } else {
            setError("Failed to fetch quiz data");
          }
        } catch (err) {
          console.error(err);
          setError("Error fetching quiz data");
        }
      }
    };

    fetchQuiz();
  }, [currentStep, currentModule]);

  if (!user)
    return (
      <div style={styles.loginContainer}>
        <div style={styles.loginCard}>
          <h1 style={styles.loginTitle}>Authentication Required</h1>
          <p style={styles.loginText}>Please log in to access this learning module</p>
          <button onClick={() => navigate("/login")} style={styles.loginButton}>
            Login
          </button>
        </div>
      </div>
    );

  if (loading) 
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading your learning module...</p>
      </div>
    );

  if (error) 
    return (
      <div style={styles.errorContainer}>
        <div style={styles.errorCard}>
          <h2 style={styles.errorTitle}>Oops! Something went wrong</h2>
          <p style={styles.errorText}>{error}</p>
          <button onClick={() => navigate(-1)} style={styles.errorButton}>
            Go Back
          </button>
        </div>
      </div>
    );

  if (!currentModule) return null;

  const handleNext = () => {
    if (currentStep < 2) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleAnswerSelect = (questionIndex, answer) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: answer,
    }));
  };

  const handleQuizSubmit = () => {
    const calculatedScore = Object.keys(selectedAnswers).reduce(
      (score, key) => score + (selectedAnswers[key] === quizData[key].correct_answer ? 1 : 0),
      0
    );
    setScore(calculatedScore);
    setQuizSubmitted(true);
  };

  const getBadgeInfo = (score, total) => {
    const percentage = (score / total) * 100;
    if (percentage >= 90) return { type: 'gold', text: 'Excellence Award', color: '#FFD700' };
    if (percentage >= 80) return { type: 'silver', text: 'Great Performance', color: '#C0C0C0' };
    if (percentage >= 70) return { type: 'bronze', text: 'Good Work', color: '#CD7F32' };
    return { type: 'participation', text: 'Keep Learning', color: '#6B73FF' };
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          currentModule.content?.learning && (
            <div style={styles.stepContainer}>
              <div style={styles.stepHeader}>
                <h2 style={styles.stepTitle}>📚 Learning Phase</h2>
                <p style={styles.stepDescription}>Watch and learn the fundamentals</p>
              </div>
              <div style={styles.learningContent}>
                <p style={styles.learningText}>{currentModule.content.learning.text}</p>
                {currentModule.content.learning.videoUrl && (
                  <div style={styles.videoCard}>
                    <div style={styles.videoHeader}>
                      <h3 style={styles.videoTitle}>📹 Learning Video</h3>
                    </div>
                    <iframe
                      width="100%"
                      height="400"
                      src={currentModule.content.learning.videoUrl}
                      title="Learning Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={styles.videoIframe}
                    ></iframe>
                  </div>
                )}
              </div>
            </div>
          )
        );
      case 1:
        return (
          currentModule.content?.coding && (
            <div style={styles.stepContainer}>
              <div style={styles.stepHeader}>
                <h2 style={styles.stepTitle}>💻 Coding Practice</h2>
                <p style={styles.stepDescription}>Practice your skills with hands-on coding</p>
              </div>
              <div style={styles.codingCard}>
                <div style={styles.codingHeader}>
                  <h3 style={styles.codingTitle}>Code Editor</h3>
                  <span style={styles.languageBadge}>
                    {currentModule.content.coding.language}
                  </span>
                </div>
                {currentModule.content.coding.externalApi && (
                  <iframe
                    src={`${currentModule.content.coding.externalApi}?embed=1&hideNavigation=1`}
                    style={styles.codeEditor}
                    title="Coding Task"
                    allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                    sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
                  ></iframe>
                )}
              </div>
            </div>
          )
        );
      case 2:
        return (
          <>
            {currentModule.content?.quiz && (
              <div style={styles.stepContainer}>
                <div style={styles.stepHeader}>
                  <h2 style={styles.stepTitle}>🎯 Quiz Time</h2>
                  <p style={styles.stepDescription}>Test your knowledge and earn a badge!</p>
                </div>
                {quizData ? (
                  <>
                    {!quizSubmitted ? (
                      <div style={styles.quizContainer}>
                        {quizData.map((question, index) => (
                          <div key={index} style={styles.questionCard}>
                            <div style={styles.questionHeader}>
                              <span style={styles.questionNumber}>Q{index + 1}</span>
                              <h4 
                                style={styles.questionText} 
                                dangerouslySetInnerHTML={{ __html: question.question }} 
                              />
                            </div>
                            <div style={styles.answersContainer}>
                              {[...question.incorrect_answers, question.correct_answer]
                                .sort(() => Math.random() - 0.5)
                                .map((answer, ansIndex) => (
                                  <label key={ansIndex} style={styles.answerLabel}>
                                    <input
                                      type="radio"
                                      name={`question-${index}`}
                                      value={answer}
                                      checked={selectedAnswers[index] === answer}
                                      onChange={() => handleAnswerSelect(index, answer)}
                                      style={styles.radioInput}
                                    />
                                    <span 
                                      style={{
                                        ...styles.answerText,
                                        ...(selectedAnswers[index] === answer ? styles.selectedAnswer : {})
                                      }} 
                                      dangerouslySetInnerHTML={{ __html: answer }} 
                                    />
                                  </label>
                                ))}
                            </div>
                          </div>
                        ))}
                        <div style={styles.quizActions}>
                          <button 
                            onClick={handleQuizSubmit} 
                            style={styles.submitButton}
                            disabled={Object.keys(selectedAnswers).length < quizData.length}
                          >
                            Submit Quiz 🚀
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div style={styles.resultsContainer}>
                        <div style={styles.congratsCard}>
                          <h2 style={styles.congratsTitle}>🎉 Congratulations!</h2>
                          <p style={styles.congratsText}>You've completed the quiz!</p>
                          <div style={styles.scoreDisplay}>
                            <span style={styles.scoreText}>Your Score: </span>
                            <span style={styles.scoreNumber}>{score}/{quizData.length}</span>
                            <span style={styles.percentage}>({Math.round((score/quizData.length)*100)}%)</span>
                          </div>
                          <div style={styles.badgeContainer}>
                            <div style={{
                              ...styles.badge,
                              backgroundColor: getBadgeInfo(score, quizData.length).color
                            }}>
                              <span style={styles.badgeIcon}>🏆</span>
                              <span style={styles.badgeText}>{getBadgeInfo(score, quizData.length).text}</span>
                            </div>
                          </div>
                        </div>
                        <div style={styles.reviewContainer}>
                          <h3 style={styles.reviewTitle}>Review Your Answers</h3>
                          {quizData.map((question, index) => (
                            <div key={index} style={styles.reviewCard}>
                              <h4 
                                style={styles.reviewQuestion} 
                                dangerouslySetInnerHTML={{ __html: question.question }} 
                              />
                              <div style={styles.reviewAnswers}>
                                {[...question.incorrect_answers, question.correct_answer]
                                  .sort(() => Math.random() - 0.5)
                                  .map((answer, ansIndex) => (
                                    <div key={ansIndex} style={styles.reviewAnswerItem}>
                                      <span 
                                        style={{
                                          ...styles.reviewAnswerText,
                                          ...(answer === question.correct_answer ? styles.correctAnswerReview : {}),
                                          ...(selectedAnswers[index] === answer && answer !== question.correct_answer ? styles.wrongAnswerReview : {})
                                        }}
                                        dangerouslySetInnerHTML={{ __html: answer }} 
                                      />
                                      {answer === question.correct_answer && (
                                        <span style={styles.correctIcon}>✅</span>
                                      )}
                                      {selectedAnswers[index] === answer && answer !== question.correct_answer && (
                                        <span style={styles.wrongIcon}>❌</span>
                                      )}
                                    </div>
                                  ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div style={styles.quizLoading}>
                    <div style={styles.spinner}></div>
                    <p>Loading your quiz...</p>
                  </div>
                )}
              </div>
            )}
          </>
        );
      default:
        return null;
    }
  };

  const steps = ['Learning', 'Coding', 'Quiz'];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.moduleTitle}>{currentModule.title}</h1>
        <p style={styles.moduleDescription}>{currentModule.description}</p>
      </div>

      <div style={styles.progressBar}>
        {steps.map((step, index) => (
          <div key={index} style={styles.progressStep}>
            <div style={{
              ...styles.progressCircle,
              ...(index <= currentStep ? styles.activeProgressCircle : {})
            }}>
              {index + 1}
            </div>
            <span style={{
              ...styles.progressLabel,
              ...(index === currentStep ? styles.activeProgressLabel : {})
            }}>
              {step}
            </span>
          </div>
        ))}
      </div>

      {renderStepContent()}

      <div style={styles.navigation}>
        <button 
          onClick={handlePrevious} 
          disabled={currentStep === 0} 
          style={{
            ...styles.navButton,
            ...styles.prevButton,
            ...(currentStep === 0 ? styles.disabledButton : {})
          }}
        >
          ← Previous
        </button>
        {currentStep < 2 ? (
          <button onClick={handleNext} style={{...styles.navButton, ...styles.nextButton}}>
            Next →
          </button>
        ) : (
          <button onClick={() => navigate(-1)} style={{...styles.navButton, ...styles.backButton}}>
            Back to Course
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    lineHeight: '1.6',
    color: '#333',
    backgroundColor: '#f8fafc',
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
    padding: '2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '16px',
    color: 'white',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
  },
  moduleTitle: {
    fontSize: '2.5rem',
    margin: '0 0 1rem 0',
    fontWeight: '700'
  },
  moduleDescription: {
    fontSize: '1.2rem',
    margin: '0',
    opacity: '0.9'
  },
  progressBar: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '3rem',
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
  },
  progressStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: '0 2rem',
    position: 'relative'
  },
  progressCircle: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: '#e2e8f0',
    color: '#64748b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    marginBottom: '0.5rem',
    transition: 'all 0.3s ease'
  },
  activeProgressCircle: {
    backgroundColor: '#6366f1',
    color: 'white',
    transform: 'scale(1.1)'
  },
  progressLabel: {
    fontSize: '0.9rem',
    color: '#64748b',
    fontWeight: '500'
  },
  activeProgressLabel: {
    color: '#6366f1',
    fontWeight: '600'
  },
  stepContainer: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0'
  },
  stepHeader: {
    textAlign: 'center',
    marginBottom: '2rem'
  },
  stepTitle: {
    fontSize: '2rem',
    color: '#1e293b',
    margin: '0 0 0.5rem 0',
    fontWeight: '700'
  },
  stepDescription: {
    color: '#64748b',
    fontSize: '1.1rem',
    margin: '0'
  },
  learningContent: {
    textAlign: 'left'
  },
  learningText: {
    fontSize: '1.1rem',
    color: '#374151',
    lineHeight: '1.7',
    marginBottom: '2rem'
  },
  videoCard: {
    backgroundColor: '#f8fafc',
    borderRadius: '12px',
    padding: '1.5rem',
    border: '2px solid #e2e8f0'
  },
  videoHeader: {
    marginBottom: '1rem'
  },
  videoTitle: {
    color: '#1e293b',
    margin: '0',
    fontSize: '1.3rem',
    fontWeight: '600'
  },
  videoIframe: {
    borderRadius: '8px'
  },
  codingCard: {
    backgroundColor: '#1e293b',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '2px solid #334155'
  },
  codingHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 1.5rem',
    backgroundColor: '#334155',
    borderBottom: '1px solid #475569'
  },
  codingTitle: {
    color: 'white',
    margin: '0',
    fontSize: '1.2rem',
    fontWeight: '600'
  },
  languageBadge: {
    backgroundColor: '#6366f1',
    color: 'white',
    padding: '0.3rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '500'
  },
  codeEditor: {
    width: '100%',
    height: '500px',
    border: 'none',
    backgroundColor: '#1e293b'
  },
  quizContainer: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  questionCard: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
    border: '2px solid #e2e8f0',
    transition: 'all 0.3s ease'
  },
  questionHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: '1rem'
  },
  questionNumber: {
    backgroundColor: '#6366f1',
    color: 'white',
    padding: '0.3rem 0.7rem',
    borderRadius: '6px',
    fontSize: '0.8rem',
    fontWeight: '600',
    marginRight: '1rem',
    flexShrink: 0
  },
  questionText: {
    color: '#1e293b',
    margin: '0',
    fontSize: '1.1rem',
    fontWeight: '600',
    lineHeight: '1.5'
  },
  answersContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  },
  answerLabel: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '0.75rem',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    border: '1px solid #e2e8f0'
  },
  radioInput: {
    marginRight: '0.75rem',
    transform: 'scale(1.2)'
  },
  answerText: {
    fontSize: '1rem',
    color: '#374151',
    flexGrow: 1
  },
  selectedAnswer: {
    backgroundColor: '#eff6ff',
    borderColor: '#3b82f6',
    color: '#1e40af'
  },
  quizActions: {
    textAlign: 'center',
    marginTop: '2rem'
  },
  submitButton: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 6px rgba(16, 185, 129, 0.3)'
  },
  resultsContainer: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  congratsCard: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '3rem',
    textAlign: 'center',
    marginBottom: '2rem',
    border: '2px solid #10b981',
    boxShadow: '0 10px 25px rgba(16, 185, 129, 0.1)'
  },
  congratsTitle: {
    fontSize: '2.5rem',
    color: '#059669',
    margin: '0 0 1rem 0',
    fontWeight: '700'
  },
  congratsText: {
    fontSize: '1.2rem',
    color: '#374151',
    marginBottom: '2rem'
  },
  scoreDisplay: {
    fontSize: '1.5rem',
    marginBottom: '2rem',
    fontWeight: '600'
  },
  scoreText: {
    color: '#374151'
  },
  scoreNumber: {
    color: '#059669',
    fontSize: '2rem',
    margin: '0 0.5rem'
  },
  percentage: {
    color: '#6b7280',
    fontSize: '1.2rem'
  },
  badgeContainer: {
    display: 'flex',
    justifyContent: 'center'
  },
  badge: {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem 2rem',
    borderRadius: '50px',
    color: 'white',
    fontWeight: '600',
    fontSize: '1.1rem',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
  },
  badgeIcon: {
    fontSize: '1.5rem',
    marginRight: '0.5rem'
  },
  badgeText: {
    fontWeight: '700'
  },
  reviewContainer: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '2rem'
  },
  reviewTitle: {
    fontSize: '1.5rem',
    color: '#1e293b',
    marginBottom: '1.5rem',
    textAlign: 'center',
    fontWeight: '600'
  },
  reviewCard: {
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    padding: '1.5rem',
    marginBottom: '1rem',
    border: '1px solid #e2e8f0'
  },
  reviewQuestion: {
    color: '#1e293b',
    fontSize: '1rem',
    marginBottom: '1rem',
    fontWeight: '600'
  },
  reviewAnswers: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  reviewAnswerItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '0.5rem',
    borderRadius: '4px'
  },
  reviewAnswerText: {
    flexGrow: 1,
    fontSize: '0.9rem'
  },
  correctAnswerReview: {
    color: '#059669',
    fontWeight: '600'
  },
  wrongAnswerReview: {
    color: '#dc2626',
    fontWeight: '500'
  },
  correctIcon: {
    marginLeft: '0.5rem',
    fontSize: '1.2rem'
  },
  wrongIcon: {
    marginLeft: '0.5rem',
    fontSize: '1.2rem'
  },
  quizLoading: {
    textAlign: 'center',
    padding: '3rem'
  },
  navigation: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '3rem'
  },
  navButton: {
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    border: 'none',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  prevButton: {
    backgroundColor: '#6b7280',
    color: 'white'
  },
  nextButton: {
    backgroundColor: '#6366f1',
    color: 'white'
  },
  backButton: {
    backgroundColor: '#059669',
    color: 'white'
  },
  disabledButton: {
    backgroundColor: '#e5e7eb',
    color: '#9ca3af',
    cursor: 'not-allowed'
  },
  loginContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8fafc'
  },
  loginCard: {
    backgroundColor: 'white',
    padding: '3rem',
    borderRadius: '16px',
    textAlign: 'center',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    maxWidth: '400px'
  },
  loginTitle: {
    color: '#1e293b',
    marginBottom: '1rem'
  },
  loginText: {
    color: '#6b7280',
    marginBottom: '2rem'
  },
  loginButton: {
    backgroundColor: '#6366f1',
    color: 'white',
    border: 'none',
    padding: '0.75rem 2rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8fafc'
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '4px solid #e5e7eb',
    borderTop: '4px solid #6366f1',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '1rem'
  },
  loadingText: {
    color: '#6b7280',
    fontSize: '1.1rem'
  },
  errorContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8fafc'
  },
  errorCard: {
    backgroundColor: 'white',
    padding: '3rem',
    borderRadius: '16px',
    textAlign: 'center',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    maxWidth: '500px',
    border: '2px solid #f87171'
  },
  errorTitle: {
    color: '#dc2626',
    marginBottom: '1rem'
  },
  errorText: {
    color: '#6b7280',
    marginBottom: '2rem'
  },
  errorButton: {
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '0.75rem 2rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer'
  }
};

// Add CSS animation for spinner
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(styleSheet);

export default SkillModule;
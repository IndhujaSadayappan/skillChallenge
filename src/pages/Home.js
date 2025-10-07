"use client"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Home = () => {
  const { user } = useAuth()

  const skillCategories = [
    {
      title: "Web Development",
      description: "Master frontend and backend technologies with hands-on projects",
      image: "/web-development-coding-screen.png",
      path: "/skills/web-development",
      modules: ["HTML/CSS", "React.js", "Node.js", "Databases"],
      color: "var(--primary)",
    },
    {
      title: "Programming",
      description: "Learn programming fundamentals and advanced concepts",
      image: "/programming-code-algorithms.jpg",
      path: "/skills/programming",
      modules: ["Python", "JavaScript", "Data Structures", "Algorithms"],
      color:"#314DBD",
    },
    {
      title: "Verbal Skills",
      description: "Enhance your communication and language abilities",
      image: "/communication-speaking-presentation.jpg",
      path: "/skills/verbal-skills",
      modules: ["Grammar", "Vocabulary", "Reading", "Writing"],
      color: "#C68FE6",
    },
    {
      title: "Aptitude Skills",
      description: "Prepare for placement tests with comprehensive practice",
      image: "/mathematics-logic-puzzles-aptitude.jpg",
      path: "/skills/aptitude",
      modules: ["Quantitative", "Logical", "Verbal", "Reasoning"],
      color: "#6C48C5",
    },
  ]

  const features = [
    {
      icon: "🎯",
      title: "Interactive Learning",
      description: "Hands-on coding practice with real-time feedback",
    },
    {
      icon: "📊",
      title: "Progress Tracking",
      description: "Visual charts and milestones to track your journey",
    },
    {
      icon: "🏆",
      title: "Certificates & Badges",
      description: "Earn recognition for your achievements",
    },
    {
      icon: "🎮",
      title: "Gamification",
      description: "Leaderboards and challenges to keep you motivated",
    },
  ]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section
        className="hero"
        style={{
          background: "linear-gradient(135deg, var(--primary) 0%, #6C48C5 100%)",
          color: "white",
          padding: "4rem 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <div className="hero-content fade-in">
            <h1
              style={{
                fontSize: "3rem",
                fontWeight: "bold",
                marginBottom: "1rem",
                textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
              }}
            >
              Master Skills, Excel in Career
            </h1>
            <p
              style={{
                fontSize: "1.25rem",
                marginBottom: "2rem",
                maxWidth: "600px",
                margin: "0 auto 2rem auto",
                opacity: 0.9,
              }}
            >
              Join thousands of learners in our comprehensive skill development platform. Learn through interactive
              modules, practice with real coding challenges, and earn certificates to boost your career.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              {!user ? (
                <>
                  <Link
                    to="/register"
                    className="btn btn-secondary"
                    style={{
                      background: "white",
                      color: "var(--primary)",
                      fontSize: "1.1rem",
                      padding: "1rem 2rem",
                    }}
                  >
                    Get Started Free
                  </Link>
                  <Link
                    to="/skills"
                    className="btn btn-outline"
                    style={{
                      borderColor: "white",
                      color: "white",
                      fontSize: "1.1rem",
                      padding: "1rem 2rem",
                    }}
                  >
                    Explore Skills
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/dashboard"
                    className="btn btn-secondary"
                    style={{
                      background: "white",
                      color: "var(--primary)",
                      fontSize: "1.1rem",
                      padding: "1rem 2rem",
                    }}
                  >
                    Continue Learning
                  </Link>
                  <Link
                    to="/skills"
                    className="btn btn-outline"
                    style={{
                      borderColor: "white",
                      color: "white",
                      fontSize: "1.1rem",
                      padding: "1rem 2rem",
                    }}
                  >
                    Browse Skills
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: "4rem 0", background: "var(--background)" }}>
        <div className="container">
          <h2
            style={{
              textAlign: "center",
              fontSize: "2.5rem",
              marginBottom: "3rem",
              color: "var(--foreground)",
            }}
          >
            Why Choose SkillMaster?
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "2rem",
            }}
          >
            {features.map((feature, index) => (
              <div key={index} className="card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{feature.icon}</div>
                <h3
                  style={{
                    fontSize: "1.5rem",
                    marginBottom: "1rem",
                    color: "var(--primary)",
                  }}
                >
                  {feature.title}
                </h3>
                <p style={{ color: "var(--muted-foreground)" }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Showcase */}
      <section style={{ padding: "4rem 0", background: "var(--muted)" }}>
        <div className="container">
          <h2
            style={{
              textAlign: "center",
              fontSize: "2.5rem",
              marginBottom: "1rem",
              color: "var(--foreground)",
            }}
          >
            Explore Our Skills
          </h2>
          <p
            style={{
              textAlign: "center",
              fontSize: "1.1rem",
              marginBottom: "3rem",
              color: "var(--muted-foreground)",
              maxWidth: "600px",
              margin: "0 auto 3rem auto",
            }}
          >
            Choose from our comprehensive skill categories designed to boost your career prospects
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2rem",
            }}
          >
            {skillCategories.map((skill, index) => (
              <div
                key={index}
                className="card"
                style={{
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                }}
              >
                <img
                  src={skill.image || "/placeholder.svg"}
                  alt={skill.title}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "var(--radius) var(--radius) 0 0",
                    marginBottom: "1rem",
                  }}
                />
                <div style={{ padding: "0 1rem 1rem 1rem" }}>
                  <h3
                    style={{
                      fontSize: "1.5rem",
                      marginBottom: "0.5rem",
                      color: skill.color,
                    }}
                  >
                    {skill.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--muted-foreground)",
                      marginBottom: "1rem",
                      lineHeight: "1.6",
                    }}
                  >
                    {skill.description}
                  </p>

                  <div style={{ marginBottom: "1.5rem" }}>
                    <h4
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: "600",
                        marginBottom: "0.5rem",
                        color: "var(--foreground)",
                      }}
                    >
                      Key Modules:
                    </h4>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {skill.modules.map((module, idx) => (
                        <span
                          key={idx}
                          className="badge"
                          style={{
                            background: skill.color,
                            color: "white",
                          }}
                        >
                          {module}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={skill.path}
                    className="btn btn-primary"
                    style={{
                      width: "100%",
                      background: skill.color,
                      borderColor: skill.color,
                    }}
                  >
                    Start Learning
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: "4rem 0", background: "var(--background)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "2rem",
              textAlign: "center",
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: "3rem",
                  fontWeight: "bold",
                  color: "var(--primary)",
                  marginBottom: "0.5rem",
                }}
              >
                10K+
              </h3>
              <p style={{ color: "var(--muted-foreground)" }}>Active Learners</p>
            </div>
            <div>
              <h3
                style={{
                  fontSize: "3rem",
                  fontWeight: "bold",
                  color: "var(--primary)",
                  marginBottom: "0.5rem",
                }}
              >
                500+
              </h3>
              <p style={{ color: "var(--muted-foreground)" }}>Learning Modules</p>
            </div>
            <div>
              <h3
                style={{
                  fontSize: "3rem",
                  fontWeight: "bold",
                  color: "var(--primary)",
                  marginBottom: "0.5rem",
                }}
              >
                95%
              </h3>
              <p style={{ color: "var(--muted-foreground)" }}>Success Rate</p>
            </div>
            <div>
              <h3
                style={{
                  fontSize: "3rem",
                  fontWeight: "bold",
                  color: "var(--primary)",
                  marginBottom: "0.5rem",
                }}
              >
                24/7
              </h3>
              <p style={{ color: "var(--muted-foreground)" }}>Learning Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section
          style={{
            padding: "4rem 0",
            background: "linear-gradient(135deg, #6C48C5 0%, var(--primary) 100%)",
            color: "white",
            textAlign: "center",
          }}
        >
          <div className="container">
            <h2
              style={{
                fontSize: "2.5rem",
                marginBottom: "1rem",
                textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
              }}
            >
              Ready to Start Your Learning Journey?
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                marginBottom: "2rem",
                opacity: 0.9,
              }}
            >
              Join thousands of successful learners and take your skills to the next level
            </p>
            <Link
              to="/register"
              className="btn btn-secondary"
              style={{
                background: "white",
                color: "var(--primary)",
                fontSize: "1.1rem",
                padding: "1rem 2rem",
              }}
            >
              Create Free Account
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}

export default Home

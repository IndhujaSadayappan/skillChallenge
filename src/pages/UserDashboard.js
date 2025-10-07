"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from "chart.js"
import { Bar, Doughnut, Line } from "react-chartjs-2"

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement)

const UserDashboard = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")
  const [userStats, setUserStats] = useState({
    totalProgress: 65,
    completedModules: 12,
    totalModules: 18,
    certificates: 3,
    badges: 8,
    streak: 7,
    totalHours: 45,
    rank: 156,
  })

  const [skillProgress, setSkillProgress] = useState([
    { skill: "Web Development", progress: 75, modules: 8, total: 12 },
    { skill: "Programming", progress: 60, modules: 6, total: 10 },
    { skill: "Verbal Skills", progress: 45, modules: 3, total: 8 },
    { skill: "Aptitude", progress: 30, modules: 2, total: 6 },
  ])

  const [recentActivity, setRecentActivity] = useState([
    { type: "completed", item: "HTML Fundamentals", date: "2 hours ago", points: 100 },
    { type: "badge", item: "First Steps Badge", date: "1 day ago", points: 50 },
    { type: "quiz", item: "CSS Basics Quiz", date: "2 days ago", points: 80 },
    { type: "certificate", item: "Web Development Basics", date: "3 days ago", points: 200 },
  ])

  const [weeklyProgress, setWeeklyProgress] = useState({
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Hours Studied",
        data: [2, 3, 1, 4, 2, 5, 3],
        backgroundColor: "#1230AE",
        borderColor: "#1230AE",
        borderWidth: 2,
      },
    ],
  })

  const skillDistribution = {
    labels: skillProgress.map((skill) => skill.skill),
    datasets: [
      {
        data: skillProgress.map((skill) => skill.progress),
        backgroundColor: ["#1230AE", "#6C48C5", "#C68FE6", "#FFF7F7"],
        borderColor: ["#0f2691", "#5a3ca8", "#b377d9", "#f0f0f0"],
        borderWidth: 2,
      },
    ],
  }

  const performanceData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Quiz Scores (%)",
        data: [65, 72, 68, 85, 78, 92],
        borderColor: "#1230AE",
        backgroundColor: "rgba(18, 48, 174, 0.1)",
        tension: 0.4,
      },
      {
        label: "Module Completion (%)",
        data: [45, 55, 60, 70, 75, 85],
        borderColor: "#6C48C5",
        backgroundColor: "rgba(108, 72, 197, 0.1)",
        tension: 0.4,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  }

  const badges = [
    { name: "First Steps", icon: "🎯", earned: true, description: "Complete your first module" },
    { name: "Quiz Master", icon: "🧠", earned: true, description: "Score 90% or higher on 5 quizzes" },
    { name: "Code Warrior", icon: "⚔️", earned: true, description: "Complete 10 coding challenges" },
    { name: "Streak Champion", icon: "🔥", earned: true, description: "Maintain a 7-day learning streak" },
    { name: "Knowledge Seeker", icon: "📚", earned: false, description: "Complete 20 modules" },
    { name: "Perfect Score", icon: "💯", earned: false, description: "Get 100% on a final exam" },
  ]

  const certificates = [
    {
      title: "Web Development Fundamentals",
      issueDate: "2024-01-15",
      skills: ["HTML", "CSS", "JavaScript"],
      verified: true,
    },
    {
      title: "Programming Basics",
      issueDate: "2024-01-10",
      skills: ["Logic", "Algorithms", "Data Structures"],
      verified: true,
    },
    {
      title: "Frontend Development",
      issueDate: "2024-01-05",
      skills: ["React", "Responsive Design", "UI/UX"],
      verified: true,
    },
  ]

  const upcomingChallenges = [
    { title: "JavaScript Mastery Challenge", difficulty: "Advanced", reward: "500 points", deadline: "3 days" },
    { title: "CSS Layout Challenge", difficulty: "Intermediate", reward: "300 points", deadline: "1 week" },
    { title: "Algorithm Challenge", difficulty: "Hard", reward: "800 points", deadline: "2 weeks" },
  ]

  const renderOverview = () => (
    <div style={{ display: "grid", gap: "2rem" }}>
      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
        <div className="card" style={{ textAlign: "center" }}>
          <h3 style={{ color: "var(--primary)", fontSize: "2rem", marginBottom: "0.5rem" }}>
            {userStats.totalProgress}%
          </h3>
          <p style={{ color: "var(--muted-foreground)" }}>Overall Progress</p>
          <div className="progress-bar" style={{ marginTop: "1rem" }}>
            <div className="progress-fill" style={{ width: `${userStats.totalProgress}%` }}></div>
          </div>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <h3 style={{ color: "#10B981", fontSize: "2rem", marginBottom: "0.5rem" }}>{userStats.completedModules}</h3>
          <p style={{ color: "var(--muted-foreground)" }}>Modules Completed</p>
          <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>of {userStats.totalModules} total</p>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <h3 style={{ color: "#F59E0B", fontSize: "2rem", marginBottom: "0.5rem" }}>{userStats.certificates}</h3>
          <p style={{ color: "var(--muted-foreground)" }}>Certificates Earned</p>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <h3 style={{ color: "#EF4444", fontSize: "2rem", marginBottom: "0.5rem" }}>{userStats.streak}</h3>
          <p style={{ color: "var(--muted-foreground)" }}>Day Streak</p>
          <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>🔥 Keep it up!</p>
        </div>
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        <div className="card">
          <h3 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Weekly Study Hours</h3>
          <div style={{ height: "300px" }}>
            <Bar data={weeklyProgress} options={chartOptions} />
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Skill Distribution</h3>
          <div style={{ height: "300px" }}>
            <Doughnut data={skillDistribution} options={doughnutOptions} />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Recent Activity</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {recentActivity.map((activity, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1rem",
                background: "var(--muted)",
                borderRadius: "var(--radius)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background:
                      activity.type === "completed"
                        ? "#10B981"
                        : activity.type === "badge"
                          ? "#F59E0B"
                          : activity.type === "quiz"
                            ? "#6C48C5"
                            : "#1230AE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "1.2rem",
                  }}
                >
                  {activity.type === "completed"
                    ? "✓"
                    : activity.type === "badge"
                      ? "🏆"
                      : activity.type === "quiz"
                        ? "❓"
                        : "🎓"}
                </div>
                <div>
                  <p style={{ fontWeight: "600", marginBottom: "0.25rem" }}>{activity.item}</p>
                  <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>{activity.date}</p>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <span className="badge badge-success">+{activity.points} pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderProgress = () => (
    <div style={{ display: "grid", gap: "2rem" }}>
      {/* Performance Chart */}
      <div className="card">
        <h3 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Performance Over Time</h3>
        <div style={{ height: "400px" }}>
          <Line data={performanceData} options={chartOptions} />
        </div>
      </div>

      {/* Skill Progress */}
      <div className="card">
        <h3 style={{ marginBottom: "1rem", color: "var(--primary)" }}>Skill Progress</h3>
        <div style={{ display: "grid", gap: "1.5rem" }}>
          {skillProgress.map((skill, index) => (
            <div key={index}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span style={{ fontWeight: "600" }}>{skill.skill}</span>
                <span style={{ color: "var(--muted-foreground)" }}>
                  {skill.modules}/{skill.total} modules
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${skill.progress}%` }}></div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem" }}>
                <span style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>{skill.progress}% complete</span>
                <Link
                  to={`/skills/${skill.skill.toLowerCase().replace(/\s+/g, "-")}`}
                  style={{ color: "var(--primary)", textDecoration: "none", fontSize: "0.9rem" }}
                >
                  Continue →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderCertificates = () => (
    <div style={{ display: "grid", gap: "2rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="card"
            style={{
              background: "linear-gradient(135deg, var(--primary) 0%, #6C48C5 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "60px",
                height: "60px",
                background: "rgba(255,255,255,0.2)",
                borderRadius: "50%",
              }}
            />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div
                style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1rem" }}
              >
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{cert.title}</h3>
                {cert.verified && <span style={{ fontSize: "1.5rem" }}>✓</span>}
              </div>
              <p style={{ opacity: 0.9, marginBottom: "1rem" }}>Issued: {cert.issueDate}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
                {cert.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: "rgba(255,255,255,0.2)",
                      padding: "0.25rem 0.75rem",
                      borderRadius: "1rem",
                      fontSize: "0.8rem",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <button
                className="btn"
                style={{
                  background: "white",
                  color: "var(--primary)",
                  border: "none",
                  width: "100%",
                }}
              >
                Download Certificate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderBadges = () => (
    <div style={{ display: "grid", gap: "2rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
        {badges.map((badge, index) => (
          <div
            key={index}
            className="card"
            style={{
              textAlign: "center",
              opacity: badge.earned ? 1 : 0.5,
              border: badge.earned ? "2px solid var(--primary)" : "2px solid var(--border)",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{badge.icon}</div>
            <h3 style={{ color: badge.earned ? "var(--primary)" : "var(--muted-foreground)", marginBottom: "0.5rem" }}>
              {badge.name}
            </h3>
            <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem", marginBottom: "1rem" }}>
              {badge.description}
            </p>
            {badge.earned ? (
              <span className="badge badge-success">Earned</span>
            ) : (
              <span className="badge">Not Earned</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )

  const renderChallenges = () => (
    <div style={{ display: "grid", gap: "2rem" }}>
      <div className="card">
        <h3 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Take a Challenge</h3>
        <p style={{ color: "var(--muted-foreground)", marginBottom: "2rem" }}>
          Test your skills with timed challenges and compete with other learners!
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {upcomingChallenges.map((challenge, index) => (
            <div key={index} className="card" style={{ border: "1px solid var(--border)" }}>
              <h4 style={{ color: "var(--primary)", marginBottom: "1rem" }}>{challenge.title}</h4>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
                <span
                  className={`badge ${
                    challenge.difficulty === "Easy"
                      ? "badge-success"
                      : challenge.difficulty === "Intermediate"
                        ? "badge-warning"
                        : "badge-error"
                  }`}
                >
                  {challenge.difficulty}
                </span>
                <span className="badge">{challenge.reward}</span>
              </div>
              <p style={{ color: "var(--muted-foreground)", marginBottom: "1rem" }}>Deadline: {challenge.deadline}</p>
              <button className="btn btn-primary" style={{ width: "100%" }}>
                Start Challenge
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSettings = () => (
    <div style={{ display: "grid", gap: "2rem" }}>
      <div className="card">
        <h3 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Profile Settings</h3>
        <div style={{ display: "grid", gap: "1rem" }}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input type="text" className="form-input" value={user?.username || ""} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" value={user?.email || ""} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Learning Goal (hours/week)</label>
            <select className="form-input">
              <option>5-10 hours</option>
              <option>10-15 hours</option>
              <option>15-20 hours</option>
              <option>20+ hours</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Notifications</h3>
        <div style={{ display: "grid", gap: "1rem" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input type="checkbox" defaultChecked />
            Email notifications for new modules
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input type="checkbox" defaultChecked />
            Daily learning reminders
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input type="checkbox" />
            Weekly progress reports
          </label>
        </div>
      </div>
    </div>
  )

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "progress", label: "Progress", icon: "📈" },
    { id: "certificates", label: "Certificates", icon: "🎓" },
    { id: "badges", label: "Badges", icon: "🏆" },
    { id: "challenges", label: "Challenges", icon: "⚡" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ]

  return (
    <div className="user-dashboard" style={{ padding: "2rem 0" }}>
      <div className="container">
        {/* Dashboard Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>Welcome back, {user?.username}!</h1>
          <p style={{ color: "var(--muted-foreground)" }}>Track your progress and continue your learning journey.</p>
        </div>

        {/* Tab Navigation */}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            marginBottom: "2rem",
            borderBottom: "1px solid var(--border)",
            overflowX: "auto",
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "1rem 1.5rem",
                border: "none",
                background: "none",
                color: activeTab === tab.id ? "var(--primary)" : "var(--muted-foreground)",
                borderBottom: activeTab === tab.id ? "2px solid var(--primary)" : "2px solid transparent",
                cursor: "pointer",
                whiteSpace: "nowrap",
                fontSize: "1rem",
                fontWeight: activeTab === tab.id ? "600" : "400",
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "overview" && renderOverview()}
          {activeTab === "progress" && renderProgress()}
          {activeTab === "certificates" && renderCertificates()}
          {activeTab === "badges" && renderBadges()}
          {activeTab === "challenges" && renderChallenges()}
          {activeTab === "settings" && renderSettings()}
        </div>
      </div>
    </div>
  )
}

export default UserDashboard

"use client"

import { useState } from "react"
import { useAuth } from "../context/AuthContext"

const Leaderboard = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("overall")
  const [timeframe, setTimeframe] = useState("weekly")

  const [leaderboardData, setLeaderboardData] = useState({
    overall: [
      {
        rank: 1,
        username: "CodeMaster",
        points: 12450,
        avatar: "👨‍💻",
        level: 25,
        badges: 15,
        completedCourses: 8,
        streak: 45,
      },
      {
        rank: 2,
        username: "WebWizard",
        points: 11380,
        avatar: "🧙‍♀️",
        level: 23,
        badges: 12,
        completedCourses: 7,
        streak: 32,
      },
      {
        rank: 3,
        username: "AlgoAce",
        points: 10250,
        avatar: "🎯",
        level: 21,
        badges: 10,
        completedCourses: 6,
        streak: 28,
      },
      {
        rank: 4,
        username: "ReactRocket",
        points: 9100,
        avatar: "🚀",
        level: 19,
        badges: 9,
        completedCourses: 5,
        streak: 15,
      },
      {
        rank: 5,
        username: "CSSNinja",
        points: 8950,
        avatar: "🥷",
        level: 18,
        badges: 8,
        completedCourses: 5,
        streak: 22,
      },
      {
        rank: 6,
        username: "JSJedi",
        points: 8850,
        avatar: "⚔️",
        level: 17,
        badges: 7,
        completedCourses: 4,
        streak: 12,
      },
      {
        rank: 7,
        username: "DataDragon",
        points: 8750,
        avatar: "🐉",
        level: 16,
        badges: 6,
        completedCourses: 4,
        streak: 8,
      },
      {
        rank: 8,
        username: "PyPioneer",
        points: 8650,
        avatar: "🐍",
        level: 15,
        badges: 5,
        completedCourses: 3,
        streak: 5,
      },
      {
        rank: 9,
        username: "DevDynamo",
        points: 8550,
        avatar: "⚡",
        level: 14,
        badges: 4,
        completedCourses: 3,
        streak: 3,
      },
      {
        rank: 10,
        username: "TechTitan",
        points: 8450,
        avatar: "🏛️",
        level: 13,
        badges: 3,
        completedCourses: 2,
        streak: 1,
      },
    ],
    webdev: [
      {
        rank: 1,
        username: "ReactRocket",
        points: 4500,
        avatar: "🚀",
        specialization: "Frontend",
        projectsCompleted: 12,
      },
      {
        rank: 2,
        username: "CSSNinja",
        points: 4200,
        avatar: "🥷",
        specialization: "UI/UX",
        projectsCompleted: 10,
      },
      {
        rank: 3,
        username: "JSJedi",
        points: 3800,
        avatar: "⚔️",
        specialization: "Full Stack",
        projectsCompleted: 8,
      },
    ],
    programming: [
      {
        rank: 1,
        username: "AlgoAce",
        points: 5200,
        avatar: "🎯",
        language: "Python",
        problemsSolved: 150,
      },
      {
        rank: 2,
        username: "CodeMaster",
        points: 4800,
        avatar: "👨‍💻",
        language: "JavaScript",
        problemsSolved: 120,
      },
      {
        rank: 3,
        username: "PyPioneer",
        points: 4200,
        avatar: "🐍",
        language: "Python",
        problemsSolved: 95,
      },
    ],
  })

  const [currentUserRank, setCurrentUserRank] = useState({
    rank: 156,
    points: 2450,
    level: 8,
    nextLevelPoints: 2800,
  })

  const [achievements, setAchievements] = useState([
    { title: "First Steps", description: "Complete your first module", icon: "🎯", date: "2024-01-15" },
    { title: "Quiz Master", description: "Score 90% or higher on 5 quizzes", icon: "🧠", date: "2024-01-18" },
    { title: "Code Warrior", description: "Complete 10 coding challenges", icon: "⚔️", date: "2024-01-20" },
  ])

  const [competitions, setCompetitions] = useState([
    {
      id: 1,
      title: "JavaScript Mastery Challenge",
      description: "Test your JavaScript skills in this week-long competition",
      startDate: "2024-02-01",
      endDate: "2024-02-07",
      participants: 245,
      prize: "Premium Course Access",
      status: "active",
    },
    {
      id: 2,
      title: "CSS Layout Championship",
      description: "Create the most creative and responsive layouts",
      startDate: "2024-02-10",
      endDate: "2024-02-17",
      participants: 189,
      prize: "Certificate + Badge",
      status: "upcoming",
    },
    {
      id: 3,
      title: "Algorithm Speed Run",
      description: "Solve algorithmic problems as fast as possible",
      startDate: "2024-01-20",
      endDate: "2024-01-27",
      participants: 312,
      prize: "Leaderboard Trophy",
      status: "completed",
    },
  ])

  const getRankIcon = (rank) => {
    if (rank === 1) return "🥇"
    if (rank === 2) return "🥈"
    if (rank === 3) return "🥉"
    return `#${rank}`
  }

  const getRankColor = (rank) => {
    if (rank === 1) return "#FFD700"
    if (rank === 2) return "#C0C0C0"
    if (rank === 3) return "#CD7F32"
    return "var(--muted-foreground)"
  }

  const renderLeaderboardTable = (data) => (
    <div className="card">
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--border)" }}>
              <th style={{ padding: "1rem", textAlign: "left" }}>Rank</th>
              <th style={{ padding: "1rem", textAlign: "left" }}>User</th>
              <th style={{ padding: "1rem", textAlign: "left" }}>Points</th>
              <th style={{ padding: "1rem", textAlign: "left" }}>Level</th>
              <th style={{ padding: "1rem", textAlign: "left" }}>Badges</th>
              <th style={{ padding: "1rem", textAlign: "left" }}>Streak</th>
            </tr>
          </thead>
          <tbody>
            {data.map((player) => (
              <tr
                key={player.rank}
                style={{
                  borderBottom: "1px solid var(--border)",
                  background: player.username === user?.username ? "var(--accent)" : "transparent",
                }}
              >
                <td style={{ padding: "1rem" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: getRankColor(player.rank),
                      fontWeight: "bold",
                    }}
                  >
                    <span style={{ fontSize: "1.2rem" }}>{getRankIcon(player.rank)}</span>
                  </div>
                </td>
                <td style={{ padding: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div style={{ fontSize: "1.5rem" }}>{player.avatar}</div>
                    <div>
                      <p style={{ fontWeight: "600", marginBottom: "0.25rem" }}>{player.username}</p>
                      {player.username === user?.username && (
                        <span className="badge badge-success" style={{ fontSize: "0.7rem" }}>
                          You
                        </span>
                      )}
                    </div>
                  </div>
                </td>
                <td style={{ padding: "1rem", fontWeight: "600", color: "var(--primary)" }}>
                  {player.points.toLocaleString()}
                </td>
                <td style={{ padding: "1rem" }}>
                  <span className="badge">{player.level}</span>
                </td>
                <td style={{ padding: "1rem" }}>{player.badges}</td>
                <td style={{ padding: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>🔥 {player.streak}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const renderCompetitions = () => (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {competitions.map((competition) => (
        <div
          key={competition.id}
          className="card"
          style={{
            border: `2px solid ${
              competition.status === "active"
                ? "#10B981"
                : competition.status === "upcoming"
                  ? "#F59E0B"
                  : "var(--border)"
            }`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1rem" }}>
            <div>
              <h3 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>{competition.title}</h3>
              <p style={{ color: "var(--muted-foreground)", marginBottom: "1rem" }}>{competition.description}</p>
            </div>
            <span
              className={`badge ${
                competition.status === "active"
                  ? "badge-success"
                  : competition.status === "upcoming"
                    ? "badge-warning"
                    : ""
              }`}
            >
              {competition.status}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div>
              <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>Start Date</p>
              <p style={{ fontWeight: "600" }}>{competition.startDate}</p>
            </div>
            <div>
              <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>End Date</p>
              <p style={{ fontWeight: "600" }}>{competition.endDate}</p>
            </div>
            <div>
              <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>Participants</p>
              <p style={{ fontWeight: "600" }}>{competition.participants}</p>
            </div>
            <div>
              <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>Prize</p>
              <p style={{ fontWeight: "600", color: "var(--primary)" }}>{competition.prize}</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            {competition.status === "active" && <button className="btn btn-primary">Join Competition</button>}
            {competition.status === "upcoming" && <button className="btn btn-outline">Register Interest</button>}
            {competition.status === "completed" && <button className="btn btn-outline">View Results</button>}
            <button className="btn btn-outline">View Details</button>
          </div>
        </div>
      ))}
    </div>
  )

  const tabs = [
    { id: "overall", label: "Overall", icon: "🏆" },
    { id: "webdev", label: "Web Dev", icon: "💻" },
    { id: "programming", label: "Programming", icon: "⚡" },
    { id: "competitions", label: "Competitions", icon: "🎯" },
  ]

  return (
    <div className="leaderboard-page" style={{ padding: "2rem 0" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>🏆 Leaderboard</h1>
          <p style={{ color: "var(--muted-foreground)" }}>Compete with learners worldwide and climb the ranks!</p>
        </div>

        {/* User Rank Card */}
        <div
          className="card"
          style={{
            background: "linear-gradient(135deg, var(--primary) 0%, #6C48C5 100%)",
            color: "white",
            marginBottom: "2rem",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "2rem", alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  marginBottom: "0.5rem",
                }}
              >
                👤
              </div>
              <p style={{ fontSize: "0.9rem", opacity: 0.9 }}>Your Rank</p>
              <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>#{currentUserRank.rank}</p>
            </div>

            <div>
              <h3 style={{ marginBottom: "1rem" }}>Welcome back, {user?.username}!</h3>
              <div
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "1rem" }}
              >
                <div>
                  <p style={{ fontSize: "0.9rem", opacity: 0.9 }}>Points</p>
                  <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>{currentUserRank.points.toLocaleString()}</p>
                </div>
                <div>
                  <p style={{ fontSize: "0.9rem", opacity: 0.9 }}>Level</p>
                  <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>{currentUserRank.level}</p>
                </div>
                <div>
                  <p style={{ fontSize: "0.9rem", opacity: 0.9 }}>Next Level</p>
                  <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
                    {currentUserRank.nextLevelPoints - currentUserRank.points} pts
                  </p>
                </div>
              </div>
              <div style={{ marginTop: "1rem" }}>
                <div
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "10px",
                    height: "8px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      background: "white",
                      height: "100%",
                      width: `${(currentUserRank.points / currentUserRank.nextLevelPoints) * 100}%`,
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>
            </div>

            <div style={{ textAlign: "center" }}>
              <button
                className="btn"
                style={{
                  background: "white",
                  color: "var(--primary)",
                  border: "none",
                }}
              >
                View Profile
              </button>
            </div>
          </div>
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

        {/* Timeframe Filter */}
        {activeTab !== "competitions" && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
            <h2 style={{ color: "var(--primary)" }}>
              {activeTab === "overall"
                ? "Overall Rankings"
                : activeTab === "webdev"
                  ? "Web Development Leaders"
                  : "Programming Champions"}
            </h2>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="form-input"
              style={{ width: "150px" }}
            >
              <option value="weekly">This Week</option>
              <option value="monthly">This Month</option>
              <option value="alltime">All Time</option>
            </select>
          </div>
        )}

        {/* Content */}
        {activeTab === "competitions" ? (
          <div>
            <h2 style={{ color: "var(--primary)", marginBottom: "2rem" }}>Active Competitions</h2>
            {renderCompetitions()}
          </div>
        ) : (
          renderLeaderboardTable(leaderboardData[activeTab])
        )}

        {/* Recent Achievements */}
        {activeTab === "overall" && (
          <div style={{ marginTop: "3rem" }}>
            <h3 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Your Recent Achievements</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
              {achievements.map((achievement, index) => (
                <div key={index} className="card" style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{achievement.icon}</div>
                  <h4 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>{achievement.title}</h4>
                  <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                    {achievement.description}
                  </p>
                  <p style={{ color: "var(--muted-foreground)", fontSize: "0.8rem" }}>{achievement.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Leaderboard

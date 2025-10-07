"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useTheme } from "../context/ThemeContext"

const Navbar = () => {
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [isSkillsOpen, setIsSkillsOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo">
            SkillMaster
          </Link>

          <ul className="nav-links">
            <li>
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>

            <li
              className="dropdown"
              onMouseEnter={() => setIsSkillsOpen(true)}
              onMouseLeave={() => setIsSkillsOpen(false)}
            >
              <span className="nav-link">Skills</span>
              <div className="dropdown-content">
                <Link to="/skills/web-development" className="dropdown-item">
                  Web Development
                </Link>
                <Link to="/skills/programming" className="dropdown-item">
                  Programming
                </Link>
                <Link to="/skills/verbal-skills" className="dropdown-item">
                  Verbal Skills
                </Link>
                <Link to="/skills/aptitude-skills" className="dropdown-item">
                  Aptitude Skills
                </Link>
              </div>
            </li>

            <li>
              <Link to="/about" className="nav-link">
                About
              </Link>
            </li>

            {user ? (
              <>
                <li>
                  <Link to="/dashboard" className="nav-link">
                    Dashboard
                  </Link>
                </li>
                {user.role === "admin" && (
                  <li>
                    <Link to="/admin" className="nav-link">
                      Admin
                    </Link>
                  </li>
                )}
                <li>
                  <div className="dropdown">
                    <span className="nav-link">{user.username}</span>
                    <div className="dropdown-content">
                      <Link to="/dashboard" className="dropdown-item">
                        Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="dropdown-item"
                        style={{ background: "none", border: "none", width: "100%", textAlign: "left" }}
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className="nav-link">
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="btn btn-primary">
                    Register
                  </Link>
                </li>
              </>
            )}

            <li>
              <button
                onClick={toggleTheme}
                className="theme-toggle"
                title={`Switch to ${isDark ? "light" : "dark"} mode`}
              >
                {isDark ? "☀️" : "🌙"}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

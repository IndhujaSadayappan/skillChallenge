"use client"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import "./styles/globals.css"

// Components & Pages
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import About from "./pages/About"
import Skills from "./pages/Skills"
import UserDashboard from "./pages/UserDashboard"
import AdminDashboard from "./pages/AdminDashboard"
import SkillModule from "./pages/SkillModule"
import CourseDetail from "./pages/CourseDetail"
import ProtectedRoute from "./components/ProtectedRoute"; 

// Context
import { AuthProvider } from "./context/AuthContext"
import { ThemeProvider } from "./context/ThemeContext"

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Navbar />
            <main>
              <Routes>
                {/* --- Public Routes --- */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/about" element={<About />} />
                <Route path="/skills" element={<Skills />} />

                {/* The more specific text-based route now comes FIRST */}
                <Route path="/skills/:domain" element={<Skills />} />

                {/* The general ID-based route comes AFTER */}
                <Route path="/courses/:courseId" element={<CourseDetail />} />


                <Route path="/skills/:skillId/:moduleSlug" element={<SkillModule />} />
                
                {/* --- Protected User Route --- */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <UserDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* --- Protected Admin Route --- */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute adminOnly={true}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* --- Not Found Route --- */}
                <Route path="*" element={<div><h2>404 Not Found</h2></div>} />
              </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
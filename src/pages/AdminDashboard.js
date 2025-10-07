// src/pages/AdminDashboard.js

"use client"
import React, { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext" // ✅ FIX: Correct relative path
import { Bar, Line, Doughnut } from "react-chartjs-2"

import CreateCourseForm from '../components/CreateCourseForm'; // ✅ FIX: Correct relative path
import EditCourseForm from '../components/EditCourseForm'; // ✅ FIX: Correct relative path

// ... the rest of your component code

const AdminDashboard = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")

  // --- State for the Content tab (New) ---
  const [courses, setCourses] = useState([]);
  const [isLoadingContent, setIsLoadingContent] = useState(true);
  const [contentError, setContentError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  // --- Your Existing Mock Data State (Unchanged) ---
  const [platformStats, setPlatformStats] = useState({
    totalUsers: 12450,
    activeUsers: 8920,
    totalModules: 156,
    completedCourses: 3240,
    totalRevenue: 89500,
    newSignups: 245,
  })
  const [userGrowth, setUserGrowth] = useState({
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      { label: "New Users", data: [320, 450, 380, 520, 680, 750], backgroundColor: "#1230AE", borderColor: "#1230AE" },
      { label: "Active Users", data: [1200, 1350, 1280, 1450, 1620, 1780], backgroundColor: "#6C48C5", borderColor: "#6C48C5" },
    ],
  })
  const [courseEnrollments, setCourseEnrollments] = useState({
    labels: ["Web Development", "Programming", "Verbal Skills", "Aptitude", "Data Science"],
    datasets: [ { data: [3200, 2800, 1500, 2100, 900], backgroundColor: ["#1230AE", "#6C48C5", "#C68FE6", "#FFF7F7", "#10B981"] } ],
  })
  const [recentUsers, setRecentUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", joinDate: "2024-01-20", status: "active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", joinDate: "2024-01-19", status: "active" },
  ])
  const [systemAlerts, setSystemAlerts] = useState([
    { type: "warning", message: "Server load is above 80%", time: "5 minutes ago" },
    { type: "info", message: "New module 'Advanced React' published", time: "1 hour ago" },
  ])

  // --- Functions for Content Management (New) ---
  const fetchCourses = async () => {
    setIsLoadingContent(true);
    setContentError('');
    try {
      const response = await fetch('http://localhost:5000/api/courses', { credentials: 'include' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch courses');
      setCourses(data.courses || []);
    } catch (err) {
      setContentError(err.message);
    } finally {
      setIsLoadingContent(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'content') {
      fetchCourses();
    }
  }, [activeTab]);

  const handleCourseCreated = () => {
    setShowCreateForm(false);
    fetchCourses();
  };

  const handleCourseUpdated = () => {
    setEditingCourse(null);
    fetchCourses();
  };

  const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "top" } } };

  // --- Your Existing Render Functions (Unchanged, collapsed for brevity) ---
  const renderOverview = () => ( <div style={{ display: "grid", gap: "2rem" }}>...</div> )
  const renderUsers = () => ( <div style={{ display: "grid", gap: "2rem" }}>...</div> )
  const renderAnalytics = () => ( <div style={{ display: "grid", gap: "2rem" }}>...</div> )
  const renderSettings = () => ( <div style={{ display: "grid", gap: "2rem" }}>...</div> )

  // --- UPDATED renderContent function ---
  const renderContent = () => {
    if (showCreateForm) {
      return <CreateCourseForm onCourseCreated={handleCourseCreated} onCancel={() => setShowCreateForm(false)} />;
    }
    if (editingCourse) {
      return <EditCourseForm course={editingCourse} onCourseUpdated={handleCourseUpdated} onCancel={() => setEditingCourse(null)} />;
    }

    return (
      <div style={{ display: "grid", gap: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ color: "var(--primary)" }}>Content Management</h2>
            <div style={{ display: "flex", gap: "1rem" }}>
              <select className="form-input" style={{ width: "150px" }}>
                <option>All Domains</option>
              </select>
              <button className="btn btn-primary" onClick={() => setShowCreateForm(true)}>Add Course</button>
            </div>
          </div>

          {isLoadingContent && <p>Loading courses...</p>}
          {contentError && <p style={{ color: 'red' }}>Error: {contentError}</p>}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {courses.map((course) => (
              <div key={course._id} className="card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1rem" }}>
                  <div>
                    <h3 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>{course.title}</h3>
                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>{course.category}</p>
                  </div>
                  <span className={`badge ${course.isActive ? "badge-success" : "badge-warning"}`}>{course.isActive ? "Published" : "Draft"}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>Enrollments</p>
                    <p style={{ fontWeight: "600", color: "var(--foreground)" }}>{course.stats?.enrolledUsers || 0}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)" }}>Difficulty</p>
                    <p style={{ fontWeight: "600", color: "var(--foreground)" }}>{course.difficulty}</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button className="btn btn-outline" style={{ flex: 1, fontSize: "0.9rem" }} onClick={() => setEditingCourse(course)}>Edit</button>
                  <button className="btn btn-primary" style={{ flex: 1, fontSize: "0.9rem" }}>View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
    )
  }

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "users", label: "Users", icon: "👥" },
    { id: "content", label: "Content", icon: "📚" },
    { id: "analytics", label: "Analytics", icon: "📈" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ]

  if (user?.role !== "admin") {
    return (
      <div className="container" style={{ padding: "2rem 0", textAlign: "center" }}>
        <h1>Access Denied</h1>
        <p>You don't have permission to access the admin dashboard.</p>
      </div>
    )
  }

  return (
    <div className="admin-dashboard" style={{ padding: "2rem 0" }}>
      <div className="container">
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>Admin Dashboard</h1>
          <p style={{ color: "var(--muted-foreground)" }}>Manage your learning platform and monitor performance.</p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem", borderBottom: "1px solid var(--border)", overflowX: "auto" }}>
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ padding: "1rem 1.5rem", border: "none", background: "none", color: activeTab === tab.id ? "var(--primary)" : "var(--muted-foreground)", borderBottom: activeTab === tab.id ? "2px solid var(--primary)" : "2px solid transparent", cursor: "pointer", whiteSpace: "nowrap", fontSize: "1rem", fontWeight: activeTab === tab.id ? "600" : "400" }}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
        <div>
          {activeTab === "overview" && renderOverview()}
          {activeTab === "users" && renderUsers()}
          {activeTab === "content" && renderContent()}
          {activeTab === "analytics" && renderAnalytics()}
          {activeTab === "settings" && renderSettings()}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard

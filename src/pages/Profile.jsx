import React, { useState } from 'react';
import './Profile.css';
import Nav from '../components/Nav';
import '../components/Nav.css';
const Profile = () => {
  const [userData, setUserData] = useState({
    profilePicture: '/src/assets/book-removebg-preview.png',
    username: 'John Doe',
    fullName: 'John Michael Doe',
    email: 'john.doe@example.com',
    bio: 'Passionate learner and coding enthusiast. Always excited to explore new technologies and build amazing projects!',
    learningStats: {
      totalCourses: 12,
      completedCourses: 8,
      completedModules: 45,
      averageScore: 87.5
    }
  });

  const [isEditingBio, setIsEditingBio] = useState(false);
  const [editedBio, setEditedBio] = useState(userData.bio);
  // const [isUploading, setIsUploading] = useState(false);
  const handleBioEdit = () => {
    setIsEditingBio(true);
  };

  const handleBioSave = () => {
    setUserData(prev => ({
      ...prev,
      bio: editedBio
    }));
    setIsEditingBio(false);
  };

  const handleBioCancel = () => {
    setEditedBio(userData.bio);
    setIsEditingBio(false);
  };
  const handleProfilePictureUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setTimeout(() => {
        const reader = new FileReader();
        reader.onload = (e) => {
          setUserData(prev => ({
            ...prev,
            profilePicture: e.target.result
          }));
          // setIsUploading(false);
        };
        reader.readAsDataURL(file);
      }, 1000);
    }
  };

  return (
    <div className="profile-page">
    <Nav/><div className="profile-container">
        <div className="profile-section user-info-section">
          <div className="profile-picture-container">
            <img 
              src={userData.profilePicture} 
              alt="Profile" 
              className="profile-picture"
            />
            <div className="upload-overlay">
              <label htmlFor="profile-upload" className="upload-label">
                <span className="upload-icon">📷</span>
              </label>
              <input
                id="profile-upload"
                type="file"
                accept="image/*"
                onChange={handleProfilePictureUpload}
              />
            </div>
          </div>

          <div className="user-details">
            <h2 className="user-name">{userData.fullName}</h2>
            <p className="user-username">@{userData.username}</p>
            <p className="user-email">{userData.email}</p>
            
            <div className="bio-section">
              <h3 className="bio-title">About Me</h3>
              {isEditingBio ? (
                <div className="bio-edit">
                  <textarea
                    value={editedBio}
                    onChange={(e) => setEditedBio(e.target.value)}
                    className="bio-textarea"
                    rows="4"
                    placeholder="Tell us about yourself..."
                  />
                  <div className="bio-actions">
                    <button 
                      className="save-btn"
                      onClick={handleBioSave}
                    >
                      Save
                    </button>
                    <button 
                      className="cancel-btn"
                      onClick={handleBioCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bio-display">
                  <p className="bio-text">{userData.bio}</p>
                  <button 
                    className="edit-bio-btn"
                    onClick={handleBioEdit}
                  >
                    ✏️ Edit Bio
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="profile-section learning-summary-section">
          <h2 className="section-title">Learning Summary</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div className="stat-content">
                <h3 className="stat-number">{userData.learningStats.totalCourses}</h3>
                <p className="stat-label">Total Courses</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <h3 className="stat-number">{userData.learningStats.completedCourses}</h3>
                <p className="stat-label">Courses Completed</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <h3 className="stat-number">{userData.learningStats.completedModules}</h3>
                <p className="stat-label">Modules Completed</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🏆</div>
              <div className="stat-content">
                <h3 className="stat-number">{userData.learningStats.averageScore}%</h3>
                <p className="stat-label">Average Score</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

const express = require("express")
const User = require("../models/User")
const { auth } = require("../middleware/auth")

const router = express.Router()

// Get global leaderboard
router.get("/global", auth, async (req, res) => {
  try {
    const users = await User.find({ isActive: true })
      .select("username firstName lastName stats.totalPoints stats.skillsCompleted")
      .sort({ "stats.totalPoints": -1 })
      .limit(50)

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      username: user.username,
      name: `${user.firstName} ${user.lastName}`,
      points: user.stats.totalPoints,
      skillsCompleted: user.stats.skillsCompleted,
    }))

    res.json({
      success: true,
      leaderboard,
    })
  } catch (error) {
    console.error("Get leaderboard error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
})

module.exports = router

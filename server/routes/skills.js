const mongoose = require("mongoose");
const express = require("express");
const Skill = require("../models/Skill");
const Progress = require("../models/Progress");
const { auth } = require("../middleware/auth");

const router = express.Router();

// Helper function to generate consistent slugs
function toSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // remove special characters
    .replace(/\s+/g, "-");    // replace spaces with dash
}

// GET all skills
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const query = { isActive: true };

    if (category) {
      query.category = { $regex: new RegExp(`^${category}$`, "i") };
    }

    const skills = await Skill.find(query).sort({ createdAt: -1 });
    res.json({ success: true, skills });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch skills" });
  }
});

// GET a specific skill module
router.get("/:skillId/:moduleSlug", auth, async (req, res) => {
  const { skillId, moduleSlug } = req.params;

  try {
    console.log("Received request for:", { skillId, moduleSlug, userId: req.userId });

    // Validate skillId
    if (!mongoose.isValidObjectId(skillId)) {
      return res.status(400).json({ success: false, message: "Invalid skill ID" });
    }

    // Validate userId
    if (!mongoose.isValidObjectId(req.userId)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    // Fetch skill
    const skill = await Skill.findById(skillId);
    if (!skill) {
      return res.status(404).json({ success: false, message: "Skill not found" });
    }

    // Find module by normalized slug
    const module = skill.modules.find(m => toSlug(m.title) === moduleSlug);
    if (!module) {
      console.log("Module not found. Available module slugs:", skill.modules.map(m => toSlug(m.title)));
      return res.status(404).json({ success: false, message: "Module not found" });
    }

    // Validate module _id
    if (!module._id || !mongoose.isValidObjectId(module._id)) {
      return res.status(500).json({ success: false, message: "Module data invalid: missing _id" });
    }

    let progress = await Progress.findOne({ userId: req.userId, skillId });
if (!progress) {
  progress = new Progress({
    userId: req.userId,
    skillId,
    moduleProgress: skill.modules.map(m => ({
      moduleId: m._id,
      learningStatus: { easy: 'not-started', medium: 'not-started', hard: 'not-started' },
      codingStatus: { easy: 'not-started', medium: 'not-started', hard: 'not-started' },
      quizStatus: { easy: 'not-started', medium: 'not-started', hard: 'not-started' },
    })),
  });
  await progress.save();
}



    res.json({ success: true, skill, module, progress });

  } catch (err) {
    console.error("Error in /:skillId/:moduleSlug route:", {
      message: err.message,
      stack: err.stack,
      skillId,
      moduleSlug,
      userId: req.userId,
    });
    res.status(500).json({ success: false, message: "Failed to fetch module", error: err.message });
  }
});

module.exports = router;

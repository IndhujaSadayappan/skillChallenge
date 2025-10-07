const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  skillId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Skill",
    required: true,
  },
moduleProgress: [
  {
    moduleId: { type: mongoose.Schema.Types.ObjectId, required: true },
    status: {
      learning: {
        type: String,
        enum: ["not-started", "in-progress", "completed"],
        default: "not-started",
      },
      coding: {
        type: String,
        enum: ["not-started", "in-progress", "completed"],
        default: "not-started",
      },
      quiz: {
        type: String,
        enum: ["not-started", "in-progress", "completed"],
        default: "not-started",
      },
    },
  },
],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Progress", progressSchema);
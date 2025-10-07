const mongoose = require("mongoose");

const moduleSchema = new mongoose.Schema({
  title: String,
  description: String,
  type: String, // 'lesson'
  estimatedTime: Number,
  order: Number,
  content: {
    learning: { text: String, videoUrl: String, resources: [String] },
    coding: { language: String, starterCode: String, externalApi: String },
    quiz: { questions: [Object], externalApi: String }
  },
  difficultyLevels: [String], // ['easy','medium','hard']
}, { _id: true });


const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  icon: { type: String },
  color: { type: String, default: "#1230AE" },
  estimatedHours: { type: Number, required: true },
  level: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
  tags: [{ type: String }],
  modules: [moduleSchema], // Subdocument schema with automatic _id
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true },
});

module.exports = mongoose.models.Skill || mongoose.model("Skill", skillSchema);

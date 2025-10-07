const mongoose = require("mongoose");

// This schema defines a single question within a quiz.
const questionSchema = new mongoose.Schema({
  question: { 
    type: String, 
    required: [true, "Question text is required."] 
  },
  options: {
    type: [String],
    required: true,
    // Ensure there are exactly 4 options for a quiz question.
    validate: [
      (val) => val.length === 4,
      'A question must have exactly 4 options.'
    ]
  },
  correct: { 
    type: Number, 
    required: [true, "The index of the correct answer is required."] 
  },
});

// This schema defines a single lesson, which can be a text lesson, video, quiz, etc.
const lessonSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, "Lesson title is required."]
  },
  type: {
    type: String,
    required: true,
    enum: ["lesson", "video", "quiz", "coding"],
  },
  order: { 
    type: Number, 
    required: true 
  },
  // 'content' holds data for text or video lessons.
  content: {
    html: String,
    videoUrl: String,
  },
  // 'quiz' holds data only if the lesson type is 'quiz'.
  quiz: {
    questions: [questionSchema], // Nests the question schema
  },
  // 'coding' can hold data for future coding challenges.
  coding: {
    description: String,
    starterCode: String,
    solution: String,
  },
}, {
  timestamps: true,
});


// This schema defines a module, which is a collection of lessons.
const moduleSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, "Module title is required."]
  },
  description: { 
    type: String, 
    required: [true, "Module description is required."]
  },
  order: { 
    type: Number, 
    required: true 
  },
  lessons: [lessonSchema], // Nests the lesson schema
}, {
  timestamps: true,
});

// --- Main Course Schema ---
// This is the top-level schema that matches your React form.
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Course title is required."],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Course description is required."],
  },
  category: {
    type: String,
    required: [true, "Course category is required."],
  },
  difficulty: {
    type: String,
    required: true,
    enum: ["Beginner", "Intermediate", "Advanced"],
    default: "Beginner",
  },
  duration: {
    type: String,
    required: [true, "Course duration is required."],
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  modules: [moduleSchema], // Nests the module schema
}, {
  // Automatically adds createdAt and updatedAt fields
  timestamps: true,
});


// Prevents Mongoose from recompiling the model if it's already been compiled
module.exports = mongoose.models.Course || mongoose.model("Course", courseSchema);

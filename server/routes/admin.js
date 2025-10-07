const express = require("express");
const router = express.Router();
const Course = require('../models/Course'); // ✅ Correctly uses the new Course model
const { auth, adminAuth } = require('../middleware/auth.js'); // ✅ Imports your security middleware

// --- IMPORTANT ---
// This line applies security to ALL routes defined in this file.
// A request must pass BOTH the 'auth' and 'adminAuth' checks to proceed.
router.use(auth, adminAuth);

// ---------------------------
// --- COURSE MANAGEMENT ---
// (For creating, editing, and deleting entire courses)
// ---------------------------

// @desc    Admin creates a new, empty course
// @route   POST /api/admin/courses
// @access  Private/Admin
router.post("/courses", async (req, res) => {
    try {
        const { title, description, category, difficulty, duration } = req.body;
        // Basic validation to ensure core fields are present
        if (!title || !description || !category || !difficulty || !duration) {
            return res.status(400).json({ success: false, message: "Please provide all required course fields." });
        }

        const newCourse = new Course(req.body);
        const savedCourse = await newCourse.save();
        res.status(201).json({ success: true, message: "Course created successfully!", course: savedCourse });

    } catch (err) {
        console.error("Admin Error - Create Course:", err);
        res.status(500).json({ success: false, message: "Server error while creating the course." });
    }
});

// ---------------------------
// --- MODULE MANAGEMENT ---
// (For adding/editing modules within a specific course)
// ---------------------------

// @desc    Admin adds a new module to a course
// @route   POST /api/admin/courses/:courseId/modules
// @access  Private/Admin
router.post("/courses/:courseId/modules", async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
        return res.status(404).json({ success: false, message: "Course not found with this ID." });
    }

    // Add the new module data from the request body to the course's modules array
    course.modules.push(req.body);
    // Sort modules by their 'order' field to maintain the curriculum structure
    course.modules.sort((a, b) => a.order - b.order);
    await course.save();

    res.status(201).json({ success: true, message: "Module added successfully!", course });

  } catch (err) {
    console.error("Admin Error - Add Module:", err);
    res.status(500).json({ success: false, message: "Server error while adding the module." });
  }
});

// ---------------------------
// --- LESSON MANAGEMENT ---
// (For adding/editing individual lessons within a specific module)
// ---------------------------

// @desc    Admin adds a new lesson to a specific module
// @route   POST /api/admin/courses/:courseId/modules/:moduleId/lessons
// @access  Private/Admin
router.post("/courses/:courseId/modules/:moduleId/lessons", async (req, res) => {
    try {
        const course = await Course.findById(req.params.courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found." });
        }

        // Mongoose's .id() method is a special helper to find a subdocument in an array
        const module = course.modules.id(req.params.moduleId);
        if (!module) {
            return res.status(404).json({ success: false, message: "Module not found within this course." });
        }
        
        // Add the new lesson data to that module's lessons array
        module.lessons.push(req.body);
        // Sort lessons to maintain order
        module.lessons.sort((a, b) => a.order - b.order);
        await course.save();

        res.status(201).json({ success: true, message: "Lesson added successfully!", course });

    } catch (err) {
        console.error("Admin Error - Add Lesson:", err);
        res.status(500).json({ success: false, message: "Server error while adding the lesson." });
    }
});

module.exports = router;


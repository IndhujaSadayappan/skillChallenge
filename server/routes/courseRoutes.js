const express = require("express");
const router = express.Router();
const Course = require('../models/Course'); // Make sure the path to your Course model is correct

// @desc    Fetch ALL active courses for the main skills/courses page, optionally filtered by category
// @route   GET /api/courses
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const query = { isActive: true };

    if (category) {
      query.category = { $regex: new RegExp(`^${category}$`, "i") };
    }

    // This finds all courses that are marked as 'isActive' and optionally filtered by category.
    // The .select("-modules") part is an optimization. It tells the database
    // NOT to send the huge, nested array of modules and lessons. This makes your
    // main course listing page load very quickly.
    const courses = await Course.find(query).select("-modules");

    res.status(200).json({
        success: true,
        count: courses.length,
        courses: courses
    });

  } catch (err) {
    console.error("API Error - Fetching All Courses:", err);
    res.status(500).json({
        success: false,
        message: "Server error occurred while fetching courses."
    });
  }
});

// @desc    Fetch a SINGLE course by its ID, including all its modules and lessons
// @route   GET /api/courses/:id
// @access  Public
router.get("/:id", async (req, res) => {
    try {
        // This finds a single course by the ID provided in the URL (e.g., /api/courses/12345)
        // It fetches the entire course document, including the full modules and lessons array,
        // so you can display the detailed curriculum to the user.
        const course = await Course.findById(req.params.id);
        
        // If no course is found, or if it's been deactivated by an admin, return a 404 error.
        if (!course || !course.isActive) {
            return res.status(404).json({ 
                success: false, 
                message: "Course not found or is not currently active." 
            });
        }
        
        res.status(200).json({ 
            success: true, 
            course: course 
        });

    } catch (err) {
        console.error(`API Error - Fetching Course ID ${req.params.id}:`, err);
        res.status(500).json({ 
            success: false, 
            message: "Server error occurred while fetching course details." 
        });
    }
});

module.exports = router;


const express = require("express");
const { register, login } = require("../../controllers/employer/employerAuthController");
const {createJobPost,getMyJobPosts,getJobPostById,updateJobPost,deleteJobPost } = require("../../controllers/employer/jobPost");
const {authMiddleware}=require('../../middlewares/authMiddleware')

const router = express.Router();

router.post("/register_employer", register);
router.post("/login", login);
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Welcome Employer ID: ${req.employer.id}` });
});

// Create a new job post
router.post("/jobs", authMiddleware, createJobPost);

// Get all job posts of logged-in employer
router.get("/jobs/me", authMiddleware, getMyJobPosts);

// Get a single job post by ID
router.get("/jobs/:id", authMiddleware, getJobPostById);

// Update a job post by ID
router.put("/jobs/:id", authMiddleware, updateJobPost);

// Delete a job post by ID
router.delete("/jobs/:id", authMiddleware, deleteJobPost);

module.exports = router;

const employerJobPost = require("../../models/employermodels/employerJobPost"); // adjust path

const createJobPost = async (req, res) => {
    try {
      const employerId = req.user.id; // from auth middleware
  
      const jobData = {
        employerId,
        jobTitle: req.body.jobTitle,
        jobPlace: req.body.jobPlace,
        description: req.body.description,
        expireDate: req.body.expireDate,
        skillRequired: req.body.skillRequired, // array
        questions: req.body.questions,         // array
        premiumJob: req.body.premiumJob || false,
        salary: req.body.salary
      };
  
      const jobPost = new employerJobPost(jobData);
      await jobPost.save();
  
      res.status(201).json({ message: "Job post created", jobPost });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error creating job post" });
    }
  };

  const getMyJobPosts = async (req, res) => {
    try {
      const employerId = req.user.id;
      const posts = await employerJobPost.find({ employerId });
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Error fetching job posts" });
    }
  };

  

  const getJobPostById = async (req, res) => {
    try {
      const post = await employerJobPost.findById(req.params.id);
      if (!post) return res.status(404).json({ message: "Job post not found" });
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Error fetching job post" });
    }
  };

  const updateJobPost = async (req, res) => {
    try {
      const post = await employerJobPost.findById(req.params.id);
      if (!post) return res.status(404).json({ message: "Job post not found" });
  
      if (post.employerId.toString() !== req.user.id) {
        return res.status(403).json({ message: "Unauthorized" });
      }
  
      const updatedData = req.body;
      const updatedPost = await employerJobPost.findByIdAndUpdate(req.params.id, updatedData, { new: true });
      res.json({ message: "Job post updated", updatedPost });
    } catch (error) {
      res.status(500).json({ message: "Error updating job post" });
    }
  };

  const deleteJobPost = async (req, res) => {
    try {
      const post = await employerJobPost.findById(req.params.id);
      if (!post) return res.status(404).json({ message: "Job post not found" });
  
      if (post.employerId.toString() !== req.user.id) {
        return res.status(403).json({ message: "Unauthorized" });
      }
  
      await post.remove();
      res.json({ message: "Job post deleted" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting job post" });
    }
  };

  module.exports = {
    createJobPost,
    getMyJobPosts,
    getJobPostById,
    updateJobPost,
    deleteJobPost
  };
  
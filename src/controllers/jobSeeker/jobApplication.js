const JobApplication = require("../../models/jobseekermodels/jobApplication"); 


const applyForJob = async (req, res) => {
    try {
      const jobSeekerId = req.user.id; // from auth middleware
      const { jobId } = req.body;
  
      // Check if already applied
      const existingApplication = await JobApplication.findOne({ jobSeekerId, jobId });
      if (existingApplication) {
        return res.status(400).json({ message: "You have already applied for this job." });
      }
  
      const application = new JobApplication({
        jobSeekerId,
        jobId
      });
  
      await application.save();
      res.status(201).json({ message: "Application submitted", application });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error submitting application" });
    }
  };

  const getMyApplications = async (req, res) => {
    try {
      const jobSeekerId = req.user.id;
      const applications = await JobApplication.find({ jobSeekerId }).populate("jobId", "jobTitle jobPlace");
      res.json(applications);
    } catch (error) {
      res.status(500).json({ message: "Error fetching applications" });
    }
  };

  const getApplicationsForJob = async (req, res) => {
    try {
      const { jobId } = req.params;
      const applications = await JobApplication.find({ jobId }).populate("jobSeekerId", "name email");
      res.json(applications);
    } catch (error) {
      res.status(500).json({ message: "Error fetching job applications" });
    }
  };
  const updateApplicationStatus = async (req, res) => {
    try {
      const { applicationId } = req.params;
      const { status } = req.body; // "accepted" or "rejected"
  
      if (!["accepted", "rejected"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
  
      const application = await JobApplication.findById(applicationId);
      if (!application) return res.status(404).json({ message: "Application not found" });
  
      application.status = status;
      await application.save();
  
      res.json({ message: "Application status updated", application });
    } catch (error) {
      res.status(500).json({ message: "Error updating application status" });
    }
  };
  module.exports = {
    applyForJob,
    getMyApplications,
    getApplicationsForJob,
    updateApplicationStatus
  };
      
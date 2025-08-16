const { default: mongoose } = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
  {
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobseeker",
      required: true
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "job", 
      required: true
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending"
    }
  },
  { timestamps: true } 
);

const JobApplication = mongoose.model("jobApplication", jobApplicationSchema);

module.exports = JobApplication;

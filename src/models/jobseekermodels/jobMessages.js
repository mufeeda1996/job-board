const { default: mongoose } = require("mongoose");

const jobseekerMessageSchema = new mongoose.Schema(
  {
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "employer",
      required: true
    },
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobseeker",
      required: true
    },
    message: {
      type: String,
      required: true
    },
    sentAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true } 
);

const JobMessages = mongoose.model("jobseekerMessage", jobseekerMessageSchema);
module.exports = JobMessages;

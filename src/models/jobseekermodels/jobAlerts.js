const { default: mongoose } = require("mongoose");

const jobAlertSchema = new mongoose.Schema(
  {
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobseeker",
      required: true
    },
    keyword: {
      type: String,
      required: true
    },
    location: {
      type: String
    },
    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly"],
      default: "daily"
    }
  },
  { timestamps: true }
);

const JobAlerts = mongoose.model("jobAlert", jobAlertSchema);
module.exports = JobAlerts;

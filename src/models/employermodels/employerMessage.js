const { default: mongoose } = require("mongoose");

const employerMessageSchema = new mongoose.Schema(
  {
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employer",
      required: true
    },
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobSeeker",
      required: true
    },
    message: { type: String, required: true },
    sentAt: { type: Date, default: Date.now }
  }
);

const employerMessage = mongoose.model("EmployerMessage", employerMessageSchema);
module.exports = employerMessage;

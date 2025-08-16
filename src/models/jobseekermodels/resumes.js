const { default: mongoose } = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobseeker",
      required: true,
    },
    filePath: {
      type: String,
      required: true
    }
  },
  { timestamps: true } 
);

const Resume = mongoose.model("resume", resumeSchema);

module.exports = Resume;

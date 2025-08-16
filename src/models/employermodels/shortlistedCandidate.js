const { default: mongoose } = require("mongoose");

const shortlistedCandidateSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployerJobPost",
      required: true
    },
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobSeeker",
      required: true
    },
    status: { type: String },
    notes: { type: String }
  },
  { timestamps: true }
);

const shortlistedCandidate = mongoose.model("ShortlistedCandidate", shortlistedCandidateSchema);
module.exports = shortlistedCandidate;

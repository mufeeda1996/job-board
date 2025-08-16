const { default: mongoose } = require("mongoose");

const updateSchema = new mongoose.Schema(
  {
    job_seeker_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobseeker",
      required: true,
    },
    PreferredLocation: {
      type: String,
    },
    resume: {
      type: String,
    },
    experience: {
      type: Number,
    },
    education: {
      type: String,
    },
    skills: {
      type: String,
    },
  },
  { timestamps: true }
);
const update = mongoose.model("ProfileUpdate", updateSchema);

module.exports = update;

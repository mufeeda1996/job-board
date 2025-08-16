const { default: mongoose } = require("mongoose");

const jobSeekerProfileSchema = new mongoose.Schema(
  {
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobseeker",
      required: true,
    },
    PreferredLocation: {
      type: String,
    },
    phone: {
      type: Number,
    },
    education: {
      type: String,
    },
    experienceYears: {
      type: Number,
    },
    bio: {
      type: String,
      required: true,
      maxLength: 255,
    },
    profileImg: {
      type: String,
    },
  },
  { timestamps: true }
);

const jobSeekerProfile = mongoose.model("profile", jobSeekerProfileSchema);

module.exports=jobSeekerProfile;

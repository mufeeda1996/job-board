const { default: mongoose } = require("mongoose");

const employerJobPostSchema = new mongoose.Schema(
    {
      employerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employer",
        required: true
      },
      jobTitle: { type: String, required: true },
      jobPlace: { type: String },
      description: { type: String },
      expireDate: { type: Date },
      skillRequired: { type: [String] }, // Array of skills
      questions: { type: [String] },
      premiumJob: { type: Boolean, default: false },
      salary: { type: Number }
    },
    { timestamps: true }
  );
  
  const employerJobPost = mongoose.model("EmployerJobPost", employerJobPostSchema);
  module.exports = employerJobPost;
  
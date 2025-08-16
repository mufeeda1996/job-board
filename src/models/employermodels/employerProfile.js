const { default: mongoose } = require("mongoose");

const employerProfileSchema = new mongoose.Schema(
  {
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employer",
      required: true
    },
    industry: { type: String },
    phoneNumber: { type: String },
    companySize: { type: String },
    address: { type: String }
  },
  { timestamps: true }
);

const employerProfile = mongoose.model("EmployerProfile", employerProfileSchema);
module.exports = employerProfile;

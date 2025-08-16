const { default: mongoose } = require("mongoose");

const employerSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    website: { type: String },
    logo: { type: String }
  },
  { timestamps: true } 
);

const Employer = mongoose.model("Employer", employerSchema);
module.exports = Employer;
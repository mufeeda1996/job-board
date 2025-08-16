const Employer = require("../../models/employermodels/employer");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const saltRounds = parseInt(process.env.saltRounds) || 5;
const jwtSecret = process.env.JWT_SECRET || "defaultSecret";


const register = async (req, res) => {
  try {
    const { companyName, email, password, website, logo } = req.body;

    
    const existing = await Employer.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Employer already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newEmployer = await Employer.create({
      companyName,
      email,
      password: hashedPassword,
      website,
      logo,
    });

    res.status(201).json({
      message: "Employer registered successfully",
      employer: {
        id: newEmployer._id,
        companyName: newEmployer.companyName,
        email: newEmployer.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error registering employer", error: error.message });
  }
};

// ========== LOGIN ==========
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const employer = await Employer.findOne({ email });
    if (!employer) {
      return res.status(404).json({ message: "Employer not found" });
    }

    const isMatch = await bcrypt.compare(password, employer.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: employer._id, email: employer.email }, jwtSecret, { expiresIn: "1d" });

    res.json({
      message: "Login successful",
      token,
      employer: {
        id: employer._id,
        companyName: employer.companyName,
        email: employer.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Error logging in", error: error.message });
  }
};

module.exports = { register, login };

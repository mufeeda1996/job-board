const jwt = require("jsonwebtoken");
const jobSeeker = require("../models/jobseekermodels/jobSeeker");
const jwtSecret = process.env.JWT_SECRET || "defaultSecret";

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ message: "No token, authorization denied" });

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = { id: decoded.id }; // attach user to request
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is not valid" });
  }
};

module.exports = { authMiddleware };

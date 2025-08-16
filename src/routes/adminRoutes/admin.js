const express = require("express");
const { register, login } = require("../../controllers/admin/authControllerAdmin");
// const authMiddleware = require("../../middlewares/employer/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Welcome Employer ID: ${req.employer.id}` });
// });

module.exports = router;

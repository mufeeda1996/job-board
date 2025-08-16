const { default: mongoose } = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["superadmin", "moderator"],
      required: true
    }
  },
  { timestamps: true } 
);

const admin = mongoose.model("admin", adminSchema);
module.exports = admin;

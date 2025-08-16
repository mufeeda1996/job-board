const { default: mongoose } = require("mongoose");

const verificationSchema = new mongoose.Schema(
  {
    entityType: {
      type: String,
      enum: ["job_seeker", "employer", "job"],
      required: true
    },
    entityId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    verifiedByAdminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "admin"
    },
    verifiedAt: {
      type: Date
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  { timestamps: true }
);

const verification = mongoose.model("verification", verificationSchema);
module.exports = verification;

const { default: mongoose } = require("mongoose");

const supportTicketSchema = new mongoose.Schema(
  {
    submittedById: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    submittedByType: {
      type: String,
      enum: ["job_seeker", "employer"],
      required: true
    },
    subject: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["open", "in_progress", "resolved", "closed"],
      default: "open"
    },
    assignedAdminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "admin"
    }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

const supportTicket = mongoose.model("supportTicket", supportTicketSchema);
module.exports = supportTicket;

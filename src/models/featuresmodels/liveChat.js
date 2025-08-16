const { default: mongoose } = require("mongoose");

const liveChatSchema = new mongoose.Schema(
  {
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobseeker",
      required: true
    },
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "employer",
      required: true
    },
    startedAt: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ["active", "closed"],
      default: "active"
    }
  },
  { timestamps: true }
);

const liveChat = mongoose.model("live_chat", liveChatSchema);
module.exports = liveChat;

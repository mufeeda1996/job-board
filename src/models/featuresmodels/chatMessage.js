const { default: mongoose } = require("mongoose");


const chatMessageSchema = new mongoose.Schema(
    {
      chatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "live_chat",
        required: true
      },
      senderType: {
        type: String,
        enum: ["employer", "job_seeker"],
        required: true
      },
      senderId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
      },
      message: {
        type: String,
        required: true
      },
      sentAt: {
        type: Date,
        default: Date.now
      }
    },
    { timestamps: true }
  );
  
  const chatMessage = mongoose.model("chat_message", chatMessageSchema);
  module.exports = chatMessage;
  
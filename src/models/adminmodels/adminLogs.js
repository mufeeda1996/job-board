const { default: mongoose } = require("mongoose");

const adminLogSchema = new mongoose.Schema(
    {
      adminId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "admin",
        required: true
      },
      action: {
        type: String,
        required: true
      },
      targetTable: {
        type: String,
        required: true
      },
      targetId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
      },
      timestamp: {
        type: Date,
        default: Date.now
      }
    }
  );
  
  const adminLogs = mongoose.model("adminLog", adminLogSchema);
  module.exports = adminLogs;
  
const { default: mongoose } = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
  {
    jobSeekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "jobseeker",
      required: true
    },
    planName: {
      type: String,
      enum: ["premium", "platinum", "basic"], 
      required: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    paymentStatus: {
      type: String,
      enum: ["paid", "pending", "failed"],
      required: true
    }
  },
  { timestamps: true }
);

const JobseekerSubscription = mongoose.model("subscription", subscriptionSchema);

module.exports = JobseekerSubscription;

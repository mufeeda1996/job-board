const { default: mongoose } = require("mongoose");

const employerSubscriptionSchema = new mongoose.Schema(
  {
    employerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employer",
      required: true
    },
    name: { type: String, required: true },
    subscriptionDate: { type: Date, required: true },
    subscriptionPlan: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    paymentStatus: {
      type: String,
      enum: ["paid", "pending", "failed"],
      required: true
    }
  },
  { timestamps: true }
);

const employerSubscription = mongoose.model("EmployerSubscription", employerSubscriptionSchema);
module.exports = employerSubscription;

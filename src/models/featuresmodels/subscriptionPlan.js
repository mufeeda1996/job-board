const { default: mongoose } = require("mongoose");

const subscriptionPlanSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    durationMonths: {
      type: Number,
      required: true
    },
    featuresJson: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    }
  },
  { timestamps: true }
);

const subscriptionPlan = mongoose.model("subscription_plan", subscriptionPlanSchema);
module.exports = subscriptionPlan;

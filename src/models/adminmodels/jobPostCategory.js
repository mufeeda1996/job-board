
const{default:mongoose} =require('mongoose')

const jobPostCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    skillLevel: {
      type: String,
      enum: ["non-skilled", "intermediate", "highly-skilled"]
    }
  },
  { timestamps: true }
);

const jobPostCategory = mongoose.model("JobPostCategory", jobPostCategorySchema);
module.exports = jobPostCategory;

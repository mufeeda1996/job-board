const { default: mongoose } = require("mongoose");

const skillsSchema= new mongoose.Schema({
job_seeker_id:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"jobseeker",
  required:true
},
skill_level:{
enum:["beginner", "intermediate", "expert"]
},
skills:{
type:String,
required:true
},
},{timestamps:true})

const skills= mongoose.model('skills',skillsSchema)

module.exports=skills
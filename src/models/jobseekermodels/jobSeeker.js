const { default: mongoose } = require("mongoose");

const jobSeekerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"]
    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true, // optional: ensures no duplicates
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"] // optional: regex validation
    },
    password: {
        type: String,
        required: [true, "password is required"],
        minlength: [8, "Password must be at least 8 characters"]
    },
    gender: {
        type: String,
        required: [true, "gender is required"],
        enum: ["female", "male", "other"]
    },
    dob: {
        type: String
    }
}, 
{ timestamps: true });

const jobSeeker = mongoose.model('jobseeker', jobSeekerSchema);

module.exports = jobSeeker;

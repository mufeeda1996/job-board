const express=require('express')
const { register,login } = require('../../controllers/authController')
const {
    applyForJob,
    getMyApplications,
    getApplicationsForJob,
    updateApplicationStatus
  } = require("../../controllers/jobSeeker/jobApplication");
const {authMiddleware}=require('../../middlewares/authMiddleware')

const { createOrUpdateProfile,getMyProfile } = require('../../controllers/jobSeeker/profileController')
const router=express.Router()

router.post('/register',register)
router.post('/login',login)
// router.get("/get",getAllJobSeekers)


router.post('/profile',authMiddleware,createOrUpdateProfile)
router.get('/profile/me',authMiddleware,getMyProfile)

// Job seeker routes
router.post("/apply", authMiddleware, applyForJob);
router.get("/my-applications", authMiddleware, getMyApplications);

// Employer routes
router.get("/applications/:jobId", authMiddleware, getApplicationsForJob);
router.put("/applications/:applicationId", authMiddleware, updateApplicationStatus);


module.exports=router
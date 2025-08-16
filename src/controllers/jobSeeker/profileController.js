const jobSeekerProfile = require("../../models/jobseekermodels/jobSeekerProfile")

const createOrUpdateProfile = async (req, res) => {
    try {
      const userId = req.user.id; // fixed
  
      const profileData = {
        jobSeekerId: userId,
        PreferredLocation: req.body.PreferredLocation,
        phone: req.body.phone,
        education: req.body.education,
        experienceYears: req.body.experienceYears,
        bio: req.body.bio,
        profileImg: req.body.profileImg
      };
  
      // check if profile exists
      let profile = await jobSeekerProfile.findOne({ jobSeekerId: userId });
  
      if (profile) {
        profile = await jobSeekerProfile.findOneAndUpdate(
          { jobSeekerId: userId },
          profileData,
          { new: true }
        );
        return res.status(200).json({ message: "Profile updated", profile });
      } else {
        profile = new jobSeekerProfile(profileData);
        await profile.save();
        return res.status(201).json({ message: "Profile created", profile });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error saving profile" });
    }
  };
  

const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await jobSeekerProfile.findOne({ jobSeekerId: userId });
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: "Error fetching profile", error });
  }
};

module.exports = { createOrUpdateProfile, getMyProfile };

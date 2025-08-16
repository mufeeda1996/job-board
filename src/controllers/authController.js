const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

const jobSeeker = require("../models/jobseekermodels/jobSeeker");

const saltRounds = parseInt(process.env.SALT_ROUNDS) || 5;

// const getAllJobSeekers = async (req, res) => {
//     try {
//         const jobSeekers = await jobSeeker.find();
//         res.json(jobSeekers);
//     } catch (error) {
//         res.status(500).json({ message: "Error fetching job seekers", error: error.message });
//     }
// };

// Register a new job seeker
const register = async (req, res) => {
    try {
        const datas=req.body
        bcrypt.hash(datas.password, saltRounds, async (error, hash)=> {
        try{
            if(hash){
                datas.password=hash
                const newUser = await jobSeeker.create(datas);
                
                res.status(201).json({ message: "created", data: newUser });
               }
               else{
                res.status(500).json({ message: "error", error: error.message });
    
               }
           
        }
        catch (err) {
            if(err.name==="mongooseError"){
                console.log(err.name)
            }
            else if(err.name==="validationError"){
                const errKeys= Object.keys(err.errors)
                const errValues= Object.values(err.errors)
                
                let message={}
    
                for(let i=0; i<errKeys.length; i++)
                {
                message[errKeys[i]]=errValues[i].message
                }
                res.status(500).json({ message});
            }
            else{
                res.status(500).json({ message:"something went wrong in server"});

            }
           
        }
        
    });
    } catch (error) {
        res.status(400).json({ message: "error", error: error.message });
    }
};



const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    const user = await jobSeeker.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

   
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "mysecret", 
      { expiresIn: "1h" } 
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { register,login };

const mongoose = require("mongoose");
require('dotenv').config();

const mongoUri = process.env.mongoDb;

const connectDb = async () => {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("✅ Database connected");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
};

module.exports = connectDb;

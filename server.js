const express = require('express');
require('dotenv').config(); // ✅ Load .env first

const connectDb = require('./src/config/db');
const adminRouter = require('./src/routes/adminRoutes/admin');
const authRouter = require('./src/routes/employerRouter/employerAuthRoutes');
const jobRouter = require('./src/routes/jobSeeker/jobseekerRouter');

const app = express();
const PORT = process.env.PORT || 3000; // fallback if .env is missing

app.use(express.json());
app.use('/', jobRouter);
app.use("/api/employers",authRouter );
app.use("/api/admin",adminRouter );



connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(` Server running on port ${PORT}`);
    });
}).catch((err) => {
    console.error(" Failed to connect to DB:", err);
});

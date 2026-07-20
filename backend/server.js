import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import mongoose from "mongoose";

import chatRoutes from "./routes/chat.js";

import resumeRoutes from "./routes/resume.js";
import atsRoute from "./routes/ats.js";

import interviewRoutes from "./routes/interview.js";
import coverRoutes from "./routes/coverletter.js";
import roadmapRoutes from "./routes/roadmap.js";
import resourceRoutes from "./routes/resources.js";
import skillGapRoute from "./routes/skillgap.js";

import authRoute from "./routes/auth.js";

import authMiddleware from "./middleware/auth.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api", chatRoutes);

app.use("/api/resume",resumeRoutes);

app.use("/api/ats", atsRoute);

app.use(
"/api/interview",
interviewRoutes
);


app.use(
"/api/coverletter",
coverRoutes
);


app.use(
"/api/roadmap",
roadmapRoutes
);

app.use("/api/resources", resourceRoutes);

app.use("/api/skillgap", skillGapRoute);

app.use("/api/auth",authRoute);

app.get("/", (req, res) => {

    res.json({

        success: true,

        message: "CareerGPT Backend Running 🚀"

    });

});

app.get("/api/profile", authMiddleware, (req,res)=>{
    res.json({
        success:true,
        user:req.user
    });
});
mongoose.connect(process.env.MONGO_URI)
.then(()=>{

    console.log("MongoDB Connected");

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});


// Import core dependencies
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

//Import our MongoDB connection function
import connectDB from "./config/db.js";
import userRoutes from './routes/userRoutes.js';
import projectRoutes from "./routes/projectRoutes.js";

// Load environment variables from backend/.env into process.env
dotenv.config();

// Connect to MongoDB Atlas
connectDB();

// Initialize the Express application
const app = express() ;
const PORT = process.env.PORT ||3001;

//Allow requests from local Vite dev server and deployed render frontend
const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL,
].filter(Boolean);

// Middleware: Allow requests from our React frontend
app.use(
    cors({
        origin: allowedOrigins,
        credentials:true,

    })
);

// Middleware: Parse incoming JSON bodies
app.use(express.json());

//check route to confirm the server responds properly
app.get('/',(req,res)=>{
    res.status(200).json({message: 'pro-tasker API is running'});
});

//Mount User Authentication routes at /api/users
app.use('/api/users',userRoutes);
app.use("/api/projects", projectRoutes);

//start the server
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});
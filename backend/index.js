// Import core dependencies
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// Load environment variables from backend/.env into process.env
dotenv.config();

// Initialize the Express application
const app = express() ;
const PORT = process.env.PORT ||3001;

// Middleware: Allow requests from our React frontend
app.use(cors());

// Middleware: Parse incoming JSON bodies
app.use(express.json());

//check route to confirm the server responds properly
app.get('/',(req,res)=>{
    res.status(200).json({message: 'pro-tasker API is running'});
});

//start the server
app.listen(PORT,()=>{
    console.log(`Server running on http://localhoast:${PORT}`);
});
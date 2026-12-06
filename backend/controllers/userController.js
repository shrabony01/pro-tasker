// Import jsonwebtoken to sign tokens and User model to create/find accounts
import jwt from 'jsonwebtoken';
import User from '../models/User.js';


 //Helper: generateToken
 //Signs a JWT containing the user's MongoDB _id, valid for 7 days.
 const generateToken = (userId) => {
    return jwt.sign({ id:userId }, process.env.JWT_SECRET, {
        expiresIn: '7d',

    });
 };
 //Register a new account
 // POST/api/users/register
 //access: Publis

 export const registerUser = async (req,res) =>{
    try {
        const {username, email, password} = req.body;

        // Validate required input fields
        if(!username || !email || !password) {
            return res.status(400).json({message: 'Please provide username, email, and password'});
        }
        // Prevent duplicate accounts with the same email
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(400).json({message: 'A user with this email already exists'});
        }
        // Create the user (User model's pre-save hook automatically hashes the password)
        const user = await User.create({
            username,
            email,
            password,
        });
        // Return user profile + signed JWT so the user is logged in right away
        res.status(201).json({
            token: generateToken(user._id),
            user:{
                _id:user._id,
                username: user.username,
                email:user.email,
            },

        });
    } catch(error) {
        res.status(500).json({message:error.message});
    }
 };
 //Authenticate an existing user and return a JWT
 // route: POST/api/users/login , access: Public

 export const loginUser = async (req,res) =>{
    try{
        const{ email,password} = req.body;

        if(!email || !password){
            return res.status(400).json({message: 'Please provide email and password'});
        }
        //Look up the user by email
        const user = await User.findOne({ email });

        // Verify user exists AND plain-text password matches stored bcrypt hash
        if(!user || !(await user.comparePassword(password))) {
            return res.status(401).json({message: 'Invalid email or password'});
        }

        //Return user profile+signed JWT
        res.status(200).json({
            token: generateToken(user._id),
            user:{
                _id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    }catch(error){
        res.status(500).json({message: error.message});
    }
 };
 //Get the current login user's profile
 // GET/api/users/me ,access:Private

 export const getMe=async(req,res)=>{
   // req.user was already attached by authMiddleware
   res.status(200).json(req.user);
 };
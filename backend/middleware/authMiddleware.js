// Import jsonwebtoken to verify incoming JWTs and User model to look up the authenticated user
import jwt from 'jsonwebtoken';
import User from '../models/User.js';


 //Auth Middleware 
 //Protects private routes by reading the "Authorization: Bearer <token>" header,
 //verifying the JWT signature, and attaching the logged-in user (without password)
 //to req.user so downstream controllers know who made the request.

 const protect = async (req, res, next) => {
    let token;

    //check the authorization header exists and start with Bearer
    if(
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ){
        try{
            //Extract the token string after 'Bearer'
            token = req.headers.authorization.split(' ')[1];

            //Verify the token using our secret key from .env
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find the user by ID from the token payload and exclude the password field
            req.user = await User.findById(decoded.id).select('-password');

            if(!req.user){
                return res.status(401).json({message: 'Not authorized,user not found'});
            }

            //Pass control to the next middleware or route controller
            return next();
        } catch(error){
            return res.status(401).json({ message: 'Not authorized,invalid token'});
        }
    }
    //if no Bearer token was provided at all
    if(!token){
        return res.status(401).json({message: 'Not authorized, no token provided'});
    }

 };
 export default protect;
 
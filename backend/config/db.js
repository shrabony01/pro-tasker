// Import Mongoose to connect Node.js to MongoDB Atlas
import mongoose from 'mongoose';

import dns from 'dns';
dns.setServers(['1.1.1.1', '8.8.8.8']);

//Connects the Express server to MongoDB Atlas using MONGO_URI from .env.
//stops the server with exit code 1 if the databse connection fails

const connectDB = async ()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    }catch(error){
        console.error(`MongoDb Connection Error: ${error.message}`);
        process.exit(1);
    }
};
export default connectDB;
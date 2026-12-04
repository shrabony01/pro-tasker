// Import Mongoose to define the User schema and bcrypt to hash passwords securely
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

// user schema
//Stores registered account credentials. Passwords are automatically hashed
//via a Mongoose pre-save hook before saving to MongoDB.

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/.+@.+\..+/, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  },
);

// Mongoose Pre-Save Hook
//Runs right before a User document is saved. If the password was created
//or modified, it hashes the plain-text password using bcrypt with 10 salt rounds.

userSchema.pre('save',async function(){
  // Skip hashing if the password field wasn't changed
  if(!this.isModified('password'))
    return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password,salt);
});

//comparePassword, Compares a plain-text login password against the hashed password stored in MongoDB.
 //Returns true if they match, false otherwise.

userSchema.methods.comparePassword = async function(candidatePassword){
    return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User',userSchema);
export default User;
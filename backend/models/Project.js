import mongoose from 'mongoose';

//Project Schema
const projectSchema = new mongoose.Schema(
    {
  name: {
    type: String,
    required: [true, "Project name is required"],
    trim: true,
  },
  description: {
    type: String,
    default: '',
    trim: true,
  },
  // Reference to the User who created and owns this project
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required:true,
  },

},
{
    timestamps: true,
}
);
const Project = mongoose.model('Project',projectSchema);
export default Project;
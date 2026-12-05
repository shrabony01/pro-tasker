import mongoose from "mongoose";

//Task Schema
const taskSchema = new mongoose.Schema(
{
  title: {
    type: String,
    required: [true, "Task title is required"],
    trim: true,
  },
  description: {
    type: String,
    default: "",
    trim: true,
  },
  status: {
    type: String,
    enum: ["To Do", "In Progress", "Done"],
    default: "To Do",
  },
  // Reference to the parent Project this task belongs to
  project:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'Project',
    required:true,
  },
},
{
    timestamps: true,
}
);
const Task = mongoose.model('Task',taskSchema);
export default Task;
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  category: String,
  priority: String,
  deadline: String,
  completed: { type: Boolean, default: false }
});

export default mongoose.model("Task", taskSchema);

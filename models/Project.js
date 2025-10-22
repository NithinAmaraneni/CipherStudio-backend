import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  content: { type: String, default: "" },
});

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  files: [fileSchema],
});

export default mongoose.model("Project", projectSchema);
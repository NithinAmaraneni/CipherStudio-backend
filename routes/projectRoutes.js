import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// ✅ Create or update project
router.post("/", async (req, res) => {
  try {
    const { id, name, files } = req.body;

    let project;
    if (id) {
      project = await Project.findByIdAndUpdate(id, { name, files }, { new: true });
    } else {
      project = new Project({ name, files });
      await project.save();
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Get project by ID
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
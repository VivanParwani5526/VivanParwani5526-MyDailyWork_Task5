const express = require("express");
const Project = require("../models/Project");
const router = express.Router();

router.post("/", async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json(project);
});

router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

router.put("/:id", async (req, res) => {
  const project = await Project.findById(req.params.id);
  project.status = req.body.status;
  await project.save();
  res.json(project);
});

module.exports = router;

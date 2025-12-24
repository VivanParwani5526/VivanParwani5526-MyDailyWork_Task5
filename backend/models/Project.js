const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  projectName: { type: String, required: true },
  task: { type: String, required: true },
  deadline: { type: String },
  status: { type: String, default: "Pending" }
});

module.exports = mongoose.model("Project", ProjectSchema);

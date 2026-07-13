const mongoose = require("mongoose");
const { type } = require("os");
const projectSchema = new mongoose.Schema({
  project_Name:{
    type:String,
    required:[true,"project name  is required"]
  }
})
const Project = mongoose.model("Project",projectSchema);
module.exports = Project;
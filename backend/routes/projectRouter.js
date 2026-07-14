const express = require("express");
const router = express.Router();
const { protectCompanyUserLogin } = require("../controller/authController.js")
const { createProject, getAllProjects, deleteProject } = require("../controller/projectController.js");
router.route("/").post(protectCompanyUserLogin, createProject).get(protectCompanyUserLogin, getAllProjects);
router.route("/:id").delete(protectCompanyUserLogin, deleteProject);
module.exports = router;

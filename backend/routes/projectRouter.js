const express = require("express");
const router = express.Router();
const { protectCompanyUserLogin } = require("../controller/authController.js")
const { createProject, getAllProjects, deleteProject, getProject, getProjectStatus } = require("../controller/projectController.js");
router.route("/").post(protectCompanyUserLogin, createProject).get(protectCompanyUserLogin, getAllProjects);
router.route("/status").get(protectCompanyUserLogin, getProjectStatus);
router.route("/:id").delete(protectCompanyUserLogin, deleteProject).get(protectCompanyUserLogin, getProject);
module.exports = router;

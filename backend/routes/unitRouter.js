const express = require("express");
const router = express.Router();
const { protectCompanyUserLogin } = require("../controller/authController");
const { addUnit, getAllUnits, deleteUnit, getProjectNames, getUnitStatus } = require("../controller/unitController");
router.route("/").post(protectCompanyUserLogin, addUnit).get(protectCompanyUserLogin, getAllUnits)
router.route("/get-project-names").get(protectCompanyUserLogin, getProjectNames)
router.route("/get-unit-status").get(protectCompanyUserLogin, getUnitStatus)
router.route("/:id").delete(protectCompanyUserLogin, deleteUnit);
module.exports = router;

const express = require("express");
const router = express.Router();
const { protectCompanyUserLogin } = require("../controller/authController");
const { addUnit, getAllUnits } = require("../controller/unitController");
router.route("/").post(protectCompanyUserLogin, addUnit).get(protectCompanyUserLogin, getAllUnits);
module.exports = router;

const express = require("express");
const router = express.Router();
const {protectCompanyUserLogin} = require("../controller/authController");
const {addUnit} = require("../controller/unitController");
router.route("/").post(protectCompanyUserLogin, addUnit);
module.exports = router;

const express = require("express");
const { getProfile, updateProfile } = require("../controller/profileController");
const { protectCompanyUserLogin } = require("../controller/authController");
const router = express.Router();
router.route("/").get(protectCompanyUserLogin, getProfile).patch(protectCompanyUserLogin, updateProfile);
module.exports = router;
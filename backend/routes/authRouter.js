const express = require("express");
const {companyUserLogin} = require("../controller/authController");
const router = express.Router();
router.route("/login").post(companyUserLogin);
console.log("Auth router loaded");
module.exports = router;
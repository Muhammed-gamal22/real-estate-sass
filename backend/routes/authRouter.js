const express = require("express");
const {companyUserLogin} = require("../controller/authController");
const router = express.Router();

router.post("/login",companyUserLogin);

module.exports = router;
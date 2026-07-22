const express = require("express")
const { protectCompanyUserLogin } = require("../controller/authController.js")
const { createProperty, resizeAllImages } = require("../controller/propertyController.js")
const { uploadMulter } = require("../utils/multer.js")
const router = express.Router()
router.route("/").post(protectCompanyUserLogin, uploadMulter, resizeAllImages, createProperty)
module.exports = router
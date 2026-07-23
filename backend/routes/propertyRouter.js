const express = require("express")
const { protectCompanyUserLogin } = require("../controller/authController.js")
const { createProperty, resizeAllImages, getAllProperties, deleteProperty, getPropertyStatus } = require("../controller/propertyController.js")
const { uploadMulter } = require("../utils/multer.js")
const router = express.Router()
router.route("/").post(protectCompanyUserLogin, uploadMulter, resizeAllImages, createProperty).get(protectCompanyUserLogin, getAllProperties)
router.route("/:id").delete(protectCompanyUserLogin, deleteProperty)
router.route("/property_status").get(protectCompanyUserLogin, getPropertyStatus)
module.exports = router
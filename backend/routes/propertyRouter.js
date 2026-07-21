const express = require("express")
const { protectCompanyUserLogin } = require("../controller/authController.js")
const { createProperty, resizeAllImages } = require("../controller/propertyController.js")
const multer = require("multer")
const AppError = require("../utils/appError.js")
const upload = require("../utils/multer.js")

// const multerStorage = multer.diskStorage({
//     destination: "../public/uploads/property_photo",
//     filename: (req, file, cb) => {
//         const ext = file.mimetype.split("/")[1]
//         cb(null, `property-${Date.now()}.${ext}`)
//     }
// })

// const multerStorage = multer.memoryStorage();

// const multerFilter = (req, file, cb) => {
//     if (file.mimetype.startsWith("image")) {
//         cb(null, true)
//     } else {
//         cb(new AppError("Only images are allowed", 400), false)
//     }
// }
// const upload = multer({ storage: multerStorage, fileFilter: multerFilter })
// const propertyImage = upload.fields([
//     { name: "property_photo", maxCount: 1 },
//     { name: "property_cover", maxCount: 3 }
// ])
const router = express.Router()
router.route("/").post(protectCompanyUserLogin, upload.single("property_photo"), createProperty)
module.exports = router
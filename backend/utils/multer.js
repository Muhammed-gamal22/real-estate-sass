const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../utils/cloudinary")
const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "Real_state_dashboard/property_photo",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
    }
})
const upload = multer({ storage })
module.exports = upload
const mongoose = require("mongoose");
const propertySchema = new mongoose.Schema({
    company_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CompanyUser",
        required: [true, "company id is required"]
    },
    property_photo: {
        type: String,
        required: [true, "property photo url is required"]
    },
    property_cover: {
        type: [String],
        required: true,
    }
})
const Property = mongoose.model("Property", propertySchema)
module.exports = Property
const mongoose = require("mongoose");
const propertySchema = new mongoose.Schema({
    company_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CompanyUser",
        required: [true, "company id is required"]
    },
    property_photos: {
        type: [String],
        required: [true, "property photo  is required"]
    },
})
const Property = mongoose.model("Property", propertySchema)
module.exports = Property
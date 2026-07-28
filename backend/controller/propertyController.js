const Property = require("../models/Property")
const catchAsync = require("../utils/catchAsync")
const sharp = require("sharp");
const uploadToCloudinary = require("../utils/uploadToCloudinary.js");
exports.createProperty = catchAsync(async (req, res) => {
    const property = await Property.create({
        company_id: req.companyUser.company_id,
        ...req.body
    })
    res.status(201).json({
        status: "success",
        data: property
    })
})


exports.getPropertyStatus = catchAsync(async (req, res) => {
    const propertyStatus = await Property.schema.path("property_status").enumValues
    res.status(200).json({
        status: "success",
        propertyStatus
    })
})
exports.getAllProperties = catchAsync(async (req, res) => {
    const properties = await Property.find({ company_id: req.companyUser.company_id })
    res.status(200).json({
        status: "success",
        properties
    })
})
exports.deleteProperty = catchAsync(async (req, res) => {
    const property = await Property.findByIdAndDelete(req.params.id)
    res.status(200).json({
        status: "success",
        data: property
    })
})
exports.getPropertyById = catchAsync(async (req, res) => {
    const { id } = req.params
    const property = await Property.findOne({
        company_id: req.companyUser.company_id,
        _id: id
    })
    res.status(200).json({
        status: "success",
        property
    })
})



exports.deletePropertyImage = catchAsync(async (req, res, next) => {
    const { property_id, image_url } = req.body;
    await cloudinary.uploader.destroy(image_url);
    const property = await Property.findOneAndUpdate(
        { company_id: req.companyUser.company_id, _id: property_id },
        {
            $pull: {
                images: {
                    image_id,
                },
            },
        },
        { new: true }
    );

    res.status(200).json({
        status: "success",
        data: property,
    });
});
exports.resizeAllImages = async (req, res, next) => {
    if (!req.files?.property_photos) return next();

    req.body.property_photos = [];

    await Promise.all(
        req.files.property_photos.map(async (file) => {

            const buffer = await sharp(file.buffer)
                .resize(500, 500)
                .jpeg({ quality: 90 })
                .toBuffer();

            const result = await uploadToCloudinary(
                buffer,
                "Real_state_dashboard/property_photo"
            );

            req.body.property_photos.push({
                public_id: result.public_id,
                url: result.secure_url
            });
        })
    );

    next();
};

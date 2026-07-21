const Property = require("../models/Property")
const catchAsync = require("../utils/catchAsync")
const sharp = require("sharp");
exports.createProperty = catchAsync(async (req, res) => {
    const property = await Property.create({
        company_id: req.companyUser.company_id,
        // property_photo:req.file.path,
        ...req.body
    })
    res.status(201).json({
        status: "success",
        data: property
    })
})
// exports.resizeImage = (req, res, next) => {
//     if (!req.file) return next()
//     req.file.filename = `property-${Date.now()}.jpeg`
//     const buffer = req.file.buffer;
//     sharp(buffer).
//         resize(500, 500).
//         toFormat("jpeg").
//         jpeg({ quality: 90 }).
//         toFile(`../public/uploads/property_photo/${req.file.filename}`)
//     next();
// } 
// exports.resizeAllImages = async (req, res, next) => {
//     if (!req.files.property_photo || !req.files.property_cover) return next()
//     let currentPropertyPhoto = req.files.property_photo.filename
//     currentPropertyPhoto = `property-${Date.now()}.jpeg`
//     const propertyPhotoBuffer = req.files.property_photo[0].buffer;
//     await sharp(propertyPhotoBuffer).
//         resize(500, 500).
//         toFormat("jpeg").
//         jpeg({ quality: 90 }).
//         toFile(`../public/uploads/property_photo/${currentPropertyPhoto}`)
//     req.body.property_photo = currentPropertyPhoto
//     req.body.property_cover = [];
//     await Promise.all(
//         req.files.property_cover.map(async (file, i) => {
//             const fileName = `property-${Date.now()}-${i + 1}.jpeg`
//             const propertyCoverBuffer = file.buffer;
//             await sharp(propertyCoverBuffer).
//                 resize(500, 500).
//                 toFormat("jpeg").
//                 jpeg({ quality: 90 }).
//                 toFile(`../public/uploads/property_cover/${fileName}`)
//             req.body.property_cover.push(fileName)
//         })
//     )
//     next()
// } 

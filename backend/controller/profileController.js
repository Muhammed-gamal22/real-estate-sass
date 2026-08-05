const Company = require("../models/Company");
const catchAsync = require("../utils/catchAsync");
exports.getProfile = catchAsync(async (req, res, next) => {
    const company = await Company.findById(req.companyUser.company_id);
    res.status(200).json({
        status: "success",
        profile: company
    })
});
exports.updateProfile = catchAsync(async (req, res, next) => {
    const company = await Company.findByIdAndUpdate(req.companyUser.company_id, req.body, { new: true });
    res.status(200).json({
        status: "success",
        profile: company
    })
});

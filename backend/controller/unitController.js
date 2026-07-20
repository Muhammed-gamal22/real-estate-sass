const { default: mongoose } = require("mongoose");
const Project = require("../models/Project");
const Unit = require("../models/Unit");
const catchAsync = require("../utils/catchAsync");
exports.addUnit = catchAsync(async (req, res, next) => {
    const count_documents = await Unit.countDocuments({
        company_id: req.companyUser.company_id
    }) + 1;
    const unit_number = `U-00${count_documents}`;
    const newUnit = await Unit.create({
        unit_number,
        company_id: req.companyUser.company_id,
        ...req.body,
    });
    res.status(201).json({
        status: "success",
        data: newUnit
    })
})


exports.getProjectNames = catchAsync(async (req, res, next) => {
    const projects = await Project.find({
        company_id: req.companyUser.company_id
    }).select("project_name").select("-__v")
    res.status(200).json({
        status: "success",
        project_names: projects.map((project) => project.project_name)
    })
})

exports.getAllUnits = catchAsync(async (req, res, next) => {
    const queryObj = { ...req.query, company_id: req.companyUser.company_id };
    let totalPages = 0;
    const excludeFields = ["page", "limit"];
    excludeFields.forEach((el) => delete queryObj[el]);
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 100;
    const skip = (page - 1) * limit;
    let units = await Unit.find(queryObj).sort({ created_at: -1 }).skip(skip).limit(limit).select("-__v")
    if (req.query.page) {
        const allUnits = await Unit.countDocuments(queryObj);
        totalPages = Math.ceil(allUnits / limit);
        if (skip >= allUnits) {
            return res.status(404).json({ message: "No units found" })
        }
    }
    res.status(200).json({
        status: "success",
        totalPages,
        units
    })
})
exports.deleteUnit = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const unit = await Unit.findByIdAndDelete(id);
    res.status(200).json({
        status: "success",
        unit
    })
})
exports.getUnitStatus = catchAsync(async (req, res, next) => {
    const units = Unit.schema.path('unit_status').enumValues
    res.status(200).json({
        status: "success",
        unit_status: units
    })
})
exports.getSingleUnit = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const unit = await Unit.findById(id).select("-__v")
    res.status(200).json({
        status: "success",
        unit
    })
})
exports.updateUnit = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const unit = await Unit.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    res.status(200).json({
        status: "success",
        unit
    })
})

exports.getUnitStatics = catchAsync(async (req, res, next) => {
    const units = await Unit.aggregate([
        {
            $match: {
                company_id: req.companyUser.company_id
            }
        },
        {
            $group: {
                _id: "$unit_status",
                allUnits: { $sum: 1 },
                availableUnits: { $sum: { $cond: [{ $eq: ["$unit_status", "متاح"] }, 1, 0] } },
                reservedUnits: { $sum: { $cond: [{ $eq: ["$unit_status", "محجوز"] }, 1, 0] } },
                soldUnits: { $sum: { $cond: [{ $eq: ["$unit_status", "مباع"] }, 1, 0] } },
            }
        }
    ])

    const unitStatics = [
        {
            title: "إجمالي الوحدات",
            count: units[0].allUnits,
            color: "text-foreground"

        },
        {
            title: "الوحدات المتاحة",
            count: units[0].availableUnits,
            color: "text-success"
        },
        {
            title: "الوحدات المحجوزة",
            count: units[0].reservedUnits,
            color: "text-warning"
        },
        {
            title: "الوحدات المباعة",
            count: units[0].soldUnits,
            color: "text-destructive"
        }
    ]

    res.status(200).json({
        status: "success",
        unitStatics
    })
})
const { default: mongoose } = require("mongoose");
const Project = require("../models/Project");
const AppError = require("../utils/appError");
const Unit = require("../models/Unit");
const catchAsync = require("../utils/catchAsync");
exports.createProject = catchAsync(async (req, res, next) => {
    if (req.body.num_of_sold_units > req.body.num_of_units) {
        return next(new AppError("The number of units sold cannot exceed the total number of units.", 400))
    }
    if (req.body.project_start_date > req.body.project_delivery_date) {
        return next(new AppError("The project delivery date must be after the project start date.", 400))
    }
    if (req.body.project_start_date < new Date()) {
        return next(new AppError("The project start date cannot be in the past.", 400))
    }
    const newP = await Project.create({
        company_id: req.companyUser.company_id,
        ...req.body
    })
    res.status(201).json({
        status: "success",
        data: newP
    })
})

exports.getAllProjects = catchAsync(async (req, res, next) => {
    const units = await Unit.find({
        company_id: req.companyUser.company_id
    })
    const [projects, projectsCount] = await Unit.aggregate(
        [
            {
                $match: {
                    company_id: req.companyUser.company_id,

                }
            },
            {
                $group: {
                    _id: "$project_name",
                    totalUnits: { $sum: 1 },
                    soldUnits: { $sum: { $cond: [{ $eq: ["$unit_status", "مباع"] }, 1, 0] } },
                }

            },
            {
                $project: {
                    project_name: "$_id",
                    totalUnits: 1,
                    soldUnits: 1,
                    progress: { $round: [{ $multiply: [{ $divide: ["$soldUnits", "$totalUnits"] }, 100] }, 2] }
                }
            }
        ]
    )
    console.log(projects);
    // const projects = await Project.find({
    //     company_id: req.companyUser.company_id
    // })
    // res.status(200).json({
    //     status: "success",
    //     projects
    // })
})


exports.getProjectStatus = catchAsync(async (req, res, next) => {
    const status = Project.schema.path("project_status").enumValues;
    res.status(200).json({
        status: "success",
        status
    })
})

exports.getProject = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const project = await Project.findById(id);
    res.status(200).json({
        status: "success",
        project
    })
})

exports.deleteProject = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const project = await Project.findByIdAndDelete(id);
    res.status(200).json({
        status: "success",
        project
    })
})

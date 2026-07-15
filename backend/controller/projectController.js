const Project = require("../models/Project");
const catchAsync = require("../utils/catchAsync");
exports.createProject = catchAsync(async (req, res, next) => {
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
    const projects = await Project.find({
        company_id: req.companyUser.company_id
    })
    res.status(200).json({
        status: "success",
        projects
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

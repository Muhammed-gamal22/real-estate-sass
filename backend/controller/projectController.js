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
    const projects = await Project.aggregate([
        {
            $match: {
                company_id: new mongoose.Types.ObjectId(req.companyUser.company_id)
            },
        },
        {
            $lookup: {
                from: "units",
                localField: "project_name",
                foreignField: "project_name",
                as: "units",
            },
        },
        {
            $project: {
                project_name: 1,
                project_status: 1,
                project_location: 1,
                project_start_date: 1,
                project_delivery_date: 1,
                project_manager: 1,
                totalUnits: {
                    $size: "$units",
                },

                soldUnits: {
                    $size: {
                        $filter: {
                            input: "$units",
                            as: "unit",
                            cond: {
                                $eq: ["$$unit.unit_status", "مباع"],
                            },
                        },
                    },
                },

                totalPrice: {
                    $sum: "$units.unit_price",
                },
            },
        },
        {
            $addFields: {
                progress: {
                    $cond: [
                        { $eq: ["$totalUnits", 0] },
                        0,
                        {
                            $round: [
                                {
                                    $multiply: [
                                        { $divide: ["$soldUnits", "$totalUnits"] },
                                        100,
                                    ],
                                },
                                2,
                            ],
                        },
                    ],
                },
            },
        },
    ]);
    const units = await Unit.aggregate([
        {
            $lookup: {
                from: "projects",
                localField: "project_name",
                foreignField: "project_name",
                as: "project"
            }
        }
    ]);

    console.log(JSON.stringify(units, null, 2));
    console.log(await Unit.find({ company_id: req.companyUser.company_id }))
    console.log(await Project.find({ company_id: req.companyUser.company_id }))
    res.status(200).json({
        status: "success",
        projects
    })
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

exports.getProjectStatics = catchAsync(async (req, res, next) => {
    const projects = await Project.aggregate([
        {
            $match: {
                company_id: new mongoose.Types.ObjectId(req.companyUser.company_id)
            }
        },
        {
            $group: {
                _id: "$project_status",
                allProjects: { $sum: 1 },
                inprogressProjects: {
                    $sum: {
                        $cond: [
                            { $eq: ["$project_status", "قيد التنفيذ"] },
                            1,
                            0
                        ]
                    }
                },
                completedProjects: {
                    $sum: {
                        $cond: [
                            { $eq: ["$project_status", "مكتمل"] },
                            1,
                            0
                        ]
                    }
                },

            }
        }
    ])
    const projectStatics = [
        {
            label: "إجمالي المشاريع",
            value: projects[0].allProjects,
            color: "text-foreground"
        },
        {
            label: "قيد التنفيذ",
            value: projects[0].inprogressProjects,
            color: "text-info"
        },
        {
            label: "مكتملة",
            value: projects[0].completedProjects,
            color: "text-success"
        }
    ]

    res.status(200).json({
        status: "success",
        projectStatics
    })
})

exports.updateProject = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const project = await Project.findByIdAndUpdate(id, req.body);
    if (!project) {
        return next(new AppError("المشروع غير موجود", 404));
    }
    res.status(200).json({
        status: "success",
        project
    })
})
exports.uploadProjectPhoto = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const file = await uploadFiles(req.files);
    if (!file) {
        return next(new AppError("الملف غير موجود", 404));
    }
    res.status(200).json({
        status: "success",
        project
    })
})
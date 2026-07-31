const mongoose = require("mongoose");
const Project = require("../models/Project");
const Unit = require("../models/Unit");
const catchAsync = require("../utils/catchAsync");

exports.addUnit = catchAsync(async (req, res, next) => {
  const count_documents =
    (await Unit.countDocuments({
      company_id: req.companyUser.company_id,
    })) + 1;

  const unit_number = `U-${String(count_documents).padStart(3, "0")}`;

  if (req.body.unit_status === "مباع") {
    req.body.sold_at = req.body.sold_at || new Date();
  } else {
    req.body.sold_at = undefined;
  }

  const newUnit = await Unit.create({
    unit_number,
    company_id: req.companyUser.company_id,
    ...req.body,
  });

  res.status(201).json({
    status: "success",
    data: newUnit,
  });
});
exports.getProjectNames = catchAsync(async (req, res, next) => {
  const projects = await Project.find({
    company_id: req.companyUser.company_id,
  })
    .select("project_name")
    .select("-__v");

  res.status(200).json({
    status: "success",
    project_names: projects.map((project) => project.project_name),
  });
});

exports.getAllUnits = catchAsync(async (req, res, next) => {
  const queryObj = { ...req.query, company_id: req.companyUser.company_id };
  const excludeFields = ["page", "limit", "search"];
  excludeFields.forEach((el) => delete queryObj[el]);

  if (req.query.search) {
    const searchRegex = new RegExp(req.query.search, "i");
    queryObj.$or = [
      { unit_name: searchRegex },
      { unit_number: searchRegex },
      { project_name: searchRegex },
      { unit_type: searchRegex },
    ];
  }

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const units = await Unit.find(queryObj)
    .sort({ createdAt: -1, _id: -1 })
    .skip(skip)
    .limit(limit)
    .select("-__v");

  const allUnits = await Unit.countDocuments(queryObj);
  const totalPages = Math.ceil(allUnits / limit) || 1;

  res.status(200).json({
    status: "success",
    totalPages,
    totalUnits: allUnits,
    page,
    units,
  });
});

exports.deleteUnit = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const unit = await Unit.findOneAndDelete({
    _id: id,
    company_id: req.companyUser.company_id,
  });

  res.status(200).json({
    status: "success",
    unit,
  });
});

exports.getUnitStatus = catchAsync(async (req, res, next) => {
  const units = Unit.schema.path("unit_status").enumValues;
  res.status(200).json({
    status: "success",
    unit_status: units,
  });
});

exports.getSingleUnit = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const unit = await Unit.findOne({
    _id: id,
    company_id: req.companyUser.company_id,
  }).select("-__v");

  res.status(200).json({
    status: "success",
    unit,
  });
});

exports.updateUnit = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const oldUnit = await Unit.findOne({
    _id: id,
    company_id: req.companyUser.company_id,
  });

  if (!oldUnit) {
    return next(new AppError("Unit not found", 404));
  }

  // أول مرة تتحول إلى مباع
  if (
    oldUnit.unit_status !== "مباع" &&
    req.body.unit_status === "مباع"
  ) {
    req.body.sold_at = req.body.sold_at || new Date();
  }

  // رجعت من مباع إلى أي حالة أخرى
  if (req.body.unit_status && req.body.unit_status !== "مباع") {
    req.body.sold_at = undefined;
  }

  const unit = await Unit.findOneAndUpdate(
    {
      _id: id,
      company_id: req.companyUser.company_id,
    },
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({
    status: "success",
    unit,
  });
});

exports.getUnitStatics = catchAsync(async (req, res, next) => {
  const company_id = req.companyUser.company_id;

  const allUnits = await Unit.countDocuments({ company_id });
  const availableUnits = await Unit.countDocuments({
    company_id,
    unit_status: "متاح",
  });
  const reservedUnits = await Unit.countDocuments({
    company_id,
    unit_status: "محجوز",
  });
  const soldUnits = await Unit.countDocuments({
    company_id,
    unit_status: "مباع",
  });

  const unitStatics = [
    {
      title: "إجمالي الوحدات",
      count: allUnits,
      color: "text-foreground",
    },
    {
      title: "الوحدات المتاحة",
      count: availableUnits,
      color: "text-success",
    },
    {
      title: "الوحدات المحجوزة",
      count: reservedUnits,
      color: "text-warning",
    },
    {
      title: "الوحدات المباعة",
      count: soldUnits,
      color: "text-destructive",
    },
  ];

  res.status(200).json({
    status: "success",
    unitStatics,
  });
});
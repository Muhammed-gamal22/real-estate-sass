const Property = require("../models/Property");
const catchAsync = require("../utils/catchAsync");
const Client = require("../models/Client");
const Unit = require("../models/Unit");
const Project = require("../models/Project");
const mongoose = require("mongoose");
exports.getDashboardCardStatistics = catchAsync(async (req, res) => {
    const propertiesCount = await Property.countDocuments()
    const clientCount = await Client.countDocuments()
    const unitsSoldCount = await Unit.countDocuments({ unit_status: "مباع" })
    const projectsInProgress = await Project.countDocuments({ project_status: "قيد التنفيذ" })


    const CARD_STATISTICS = [{
        title: "إجمالي العقارات",
        count: propertiesCount,
    },
    {
        title: "العملاء المحتملين",
        count: clientCount,
    },
    {
        title: "الوحدات المباعة",
        count: unitsSoldCount,
    },
    {
        title: "المشاريع النشطة",
        count: projectsInProgress,
    }
    ]
    res.status(200).json({
        CARD_STATISTICS
    });
})
exports.getMonthlySalesAndCLients = catchAsync(async (req, res) => {
    const clients = await Client.aggregate([
        {
            $match: {
                company_id: new mongoose.Types.ObjectId(req.companyUser.company_id),
                stage: "جديد",

            },
        },
        {
            $group: {
                _id: { $month: "$updatedAt" },
                count: { $sum: 1 },
            },
        },
        {
            $sort: { "_id": 1 },
        },
    ]);
    console.log(clients);
    const sales = await Unit.aggregate([
        {
            $match: {
                company_id: req.companyUser.company_id,
                unit_status: "مباع",
                sold_at: { $ne: null },
            },
        },
        {
            $group: {
                _id: { $month: "$sold_at" },
                count: { $sum: 1 },
            },
        },
        {
            $sort: { "_id": 1 },
        },
    ]);

    const months = [
        "يناير",
        "فبراير",
        "مارس",
        "أبريل",
        "مايو",
        "يونيو",
        "يوليو",
        "أغسطس",
        "سبتمبر",
        "أكتوبر",
        "نوفمبر",
        "ديسمبر",
    ];
    console.log(clients)

    const result = months.map((month, index) => ({
        month,
        sales: sales.find((s) => s._id === index + 1)?.count || 0,
        clients: clients.find((c) => c._id === index + 1)?.count || 0,
    }));
    res.status(200).json({
        status: "success",
        result,
    });
})
const express = require("express");
const { getDashboardCardStatistics, getMonthlySalesAndCLients, getPropertyTypesStatics } = require("../controller/dashboardController.js")
const { protectCompanyUserLogin } = require("../controller/authController.js")
const router = express.Router();
router.route("/monthly_sales_and_clients").get(protectCompanyUserLogin, getMonthlySalesAndCLients)
router.route("/card_statistics").get(protectCompanyUserLogin, getDashboardCardStatistics);
router.route("/property_types_statics").get(protectCompanyUserLogin, getPropertyTypesStatics);
module.exports = router;
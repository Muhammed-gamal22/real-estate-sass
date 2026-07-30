const express = require("express");
const router = express.Router();
const { protectCompanyUserLogin } = require("../controller/authController.js");
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controller/userController.js");

router
  .route("/")
  .post(protectCompanyUserLogin, createUser)
  .get(protectCompanyUserLogin, getAllUsers);

router
  .route("/:id")
  .get(protectCompanyUserLogin, getUserById)
  .patch(protectCompanyUserLogin, updateUser)
  .delete(protectCompanyUserLogin, deleteUser);

module.exports = router;

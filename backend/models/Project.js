const mongoose = require("mongoose");
const projectSchema = new mongoose.Schema({
  company_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "companyusers"
  },
  project_name: { type: String, required: true, trim: true, unique: true },
  project_status: {
    type: String,
    enums: ["قيد التنفيذ", "مكتمل", "تخطيط"],
    default: "قيد التنفيذ"
  },
  project_location: { type: String, required: true, trim: true },
  location_lat: {
    type: Number,
    required: true,
    default: 0
  },
  location_lng: {
    type: Number,
    required: true,
    default: 0
  },
  project_budget: {
    type: Number,
    required: true,
    default: 0
  },
  num_of_units: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  num_of_sold_units: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
    validate: {
      validator: function (value) {
        return value <= this.num_of_units;
      },
      message: "عدد الوحدات المباعة لا يمكن أن يكون أكبر من إجمالي عدد الوحدات"
    }
  },

  project_delivery_date: {
    type: Date,
    required: true,
    default: Date.now()
  },
  project_manager: {
    type: String,
    required: true,
    trim: true
  },
})

const Project = mongoose.model("Project", projectSchema);
module.exports = Project;
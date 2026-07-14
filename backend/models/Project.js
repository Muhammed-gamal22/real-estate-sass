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
  num_of_units: {
    type: Number,
    required: true,
    default: 0
  },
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
  num_of_sold_units: {
    type: Number,
    required: true,
    default: 0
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

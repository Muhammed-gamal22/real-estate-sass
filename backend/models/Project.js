const mongoose = require("mongoose");
const projectSchema = new mongoose.Schema({
  company_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "companyusers"
  },
  project_name: { type: String, required: true, trim: true, unique: true },
  project_status: {
    type: String,
    enum: ["قيد التنفيذ", "مكتمل", "تخطيط"],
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
  project_start_date: {
    type: Date,
    required: true,
    validate: {
      validator: function (value) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return value >= today;
      },
      message: "تاريخ بداية المشروع لا يمكن أن يكون في الماضي"
    }
  },

  project_delivery_date: {
    type: Date,
    required: true,
    validate: {
      validator: function (value) {
        return value > this.project_start_date;
      },
      message: "تاريخ التسليم يجب أن يكون بعد تاريخ بداية المشروع"
    }
  },
  project_manager: {
    type: String,
    required: true,
    trim: true
  },
})

const Project = mongoose.model("Project", projectSchema);
module.exports = Project;
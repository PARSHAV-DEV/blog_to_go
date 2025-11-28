const mongoose = require("mongoose");

const ActivitySchema = new mongoose.Schema({
  type: { type: String, required: true },
  message: { type: String, required: true },
  by: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  meta: { type: Object, default: {} },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Activity", ActivitySchema);

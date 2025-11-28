const Activity = require("../models/Activity");

async function logActivity(type, message, userId = null, meta = {}) {
  try {
    await Activity.create({
      type,
      message,
      by: userId,
      meta,
      date: new Date(),
    });
  } catch (err) {
    console.error("Activity logging failed:", err.message);
  }
}

module.exports = logActivity;

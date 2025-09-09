const Progress = require("../models/Progress");

exports.addProgressEntry = async (req, res, next) => {
  try {
    const payload = { ...req.body, user: req.user.id };
    const entry = new Progress(payload);
    await entry.save();
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
};

exports.getProgressEntries = async (req, res, next) => {
  try {
    const entries = await Progress.find({ user: req.user.id }).sort("-date");
    res.json(entries);
  } catch (err) {
    next(err);
  }
};

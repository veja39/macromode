const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const progressController = require("../controllers/progressController");

router.post("/", auth, progressController.addProgressEntry);
router.get("/", auth, progressController.getProgressEntries);

module.exports = router;

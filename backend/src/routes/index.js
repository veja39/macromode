const express = require("express");
const router = express.Router();

router.use("/auth", require("./auth"));
router.use("/users", require("./users"));
router.use("/workouts", require("./workouts"));
router.use("/meals", require("./meals"));
router.use("/goals", require("./goals"));
router.use("/progress", require("./progress"));
router.use("/notifications", require("./notifications"));

module.exports = router;

const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");
const routes = require("./routes");
const errorHandler = require("./middlewares/errorHandler");
const notificationService = require("./services/notificationService");
const fitnessBotRoutes = require("./routes/fitnessBot");

dotenv.config();
const app = express();

// connect DB
connectDB();

// const mongoose = require("mongoose");

// const uri =
//   "mongodb://mahmudulkabirhimel_db_user:XZDJmsVfyZzN0fbs@cluster0-shard-00-00.bsovxx0.mongodb.net:27017,cluster0-shard-00-01.bsovxx0.mongodb.net:27017,cluster0-shard-00-02.bsovxx0.mongodb.net:27017/macromode?ssl=true&replicaSet=atlas-xxxx-shard-0&authSource=admin&retryWrites=true&w=majority";

// mongoose
//   .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("MongoDB connected successfully"))
//   .catch((err) => console.error("MongoDB connection error:", err));

app.use(express.json());
app.use(cors());
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

app.use("/api", routes);
app.use("/api/fitness-bot", fitnessBotRoutes);

// global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// start scheduled reminders
notificationService.startScheduledReminders();

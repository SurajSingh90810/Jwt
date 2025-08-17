const express = require("express");
const app = express();
require("dotenv").config();
const mongoose = require("mongoose");
const path = require("path");
const multer = require("multer");

app.use(express.json());

const userRoute = require("./routes/userRoute");
const authRoute = require("./routes/authRoute");

app.use("/api", userRoute);
app.use("/", authRoute);

mongoose
  .connect("mongodb://localhost:27017/jwt")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// Set up view engine (EJS example)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // Ensure this path is correct

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});

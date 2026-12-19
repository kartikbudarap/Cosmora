const express = require("express");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const movieModel = require("./models/movie.model");
dotenv.config();

app.get("/home", (req, res) => {
  return res.json({
    message: "Welcome to the home page!",
  });
});

app.listen(process.env.PORT, async () => {
  console.log("Server is running on port " + process.env.PORT);

  await mongoose.connect(process.env.DB_URL);
  console.log("Connected to MongoDB");
  
});

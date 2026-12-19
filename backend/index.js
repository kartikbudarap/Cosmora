const express = require("express");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
dotenv.config();

//middlewares
app.use(express.json());

//routes
const movieRoutes = require("./routes/movie.routes");

app.use("/cosmora/api/v1", movieRoutes);


app.listen(process.env.PORT, async () => {
  console.log("Server is running on port " + process.env.PORT);

  await mongoose.connect(process.env.DB_URL);
  console.log("Connected to MongoDB");
  
});

const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movie.controller");

/**
 * Route to create a new movie.
 */
router.post("/movies",movieController.createMovie);

module.exports = router;
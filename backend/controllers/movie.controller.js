const movieModel = require("../models/movie.model");

/**
 * Controller function to create a new movie.
 * @param {Object} req - The request object containing movie data in the body.
 * @param {Object} res - The response object used to send back the result.
 * returns movie object if successful, otherwise returns an error message.
 */
const createMovie = async (req, res) => {
    try{
        const movie = await movieModel.create(req.body);
        return res.status(201).json({
            success: true,
            error: {},
            data: movie,
            message: "Successfully created a new movie",
        });
    }
    catch(err){
        return res.status(500).json({
            success: false, 
            error: err.message,
            data: {},
            message: "Error creating movie",
        });
    }
}

module.exports = {
  createMovie,
};
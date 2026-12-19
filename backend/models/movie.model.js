const mongoose = require('mongoose');

/**
 * Movie Schema
 * Define schema of the moviie resource to be stored in the database
 */
const movieSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    casts: {
        type: [String], //array of strings
        required: true
    },
    trailerUrl: {
        type: String,
        required: true
    },
    language: {
        type: String, //array of strings
        required: true,
        default: 'English'
    },
    releaseDate: {
        type: String,
        required: true
    },
    director: {
        type: String,
        required: true
    },
    releaseStatus: {
        type: String,
        required: true,
        default: 'RELEASED'
    },
 

},{timestamps: true});

// Create a model from the schema
const movieModel = mongoose.model('Movie', movieSchema);
module.exports = movieModel;
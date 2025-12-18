import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, required: true },
  description: { type: String, required: true },
  genre: { type: String, required: true },
  duration: { type: String, required: true },
  votes: { type: String, required: true },
  releaseDate: { type: String, required: true },
  language: { type: String, required: true },
  formats: [{ type: String, required: true }]
});

const Movie = mongoose.models.Movie || mongoose.model('Movie', movieSchema);

export default Movie;
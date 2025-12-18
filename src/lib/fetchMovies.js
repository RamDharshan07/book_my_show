import { cache } from 'react';
import connectToDatabase from './mongodb.js';
import Movie from '../models/Movie.js';

export const getMovies = cache(async () => {
  await connectToDatabase();
  const movies = await Movie.find({}).lean();
  return movies.map(movie => ({
    ...movie,
    _id: movie._id.toString() // Convert ObjectId to string if needed
  }));
});
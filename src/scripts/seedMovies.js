import connectToDatabase from '../lib/mongodb.js';
import Movie from '../models/Movie.js';
import { movies } from '../data/movies.js';

async function seedMovies() {
  await connectToDatabase();

  // Clear existing movies
  await Movie.deleteMany({});

  // Insert new movies
  await Movie.insertMany(movies);

  console.log('Movies seeded successfully');
  process.exit(0);
}

seedMovies().catch(console.error);
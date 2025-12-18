'use client';

import { movies } from '../../../data/movies';
import Link from 'next/link';
import Image from 'next/image';

import { use } from 'react';

export default function MoviePage({ params }) {
  const { id } = use(params);
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return <div className="text-center text-2xl mt-10">Movie not found</div>;
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl dark:bg-gray-900 dark:text-white">
      <div className="flex flex-col md:flex-row gap-6">
        <Image
          src={movie.image}
          alt={movie.title}
          width={300}
          height={450}
          className="w-full md:w-1/3 h-96 object-cover rounded-lg shadow-lg"
        />
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
          <div className="flex items-center mb-4">
            <p className="text-lg font-semibold mr-4">Rating: <span className="font-normal">{movie.rating}/10 ({movie.votes})</span></p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
              Rate now
            </button>
          </div>
          <div className="mb-4 space-y-2">
            <p className="text-lg font-semibold">Duration: <span className="font-normal">{movie.duration}</span></p>
            <p className="text-lg font-semibold">Genre: <span className="font-normal">{movie.genre}</span></p>
            <p className="text-lg font-semibold">Language: <span className="font-normal">{movie.language}</span></p>
            <p className="text-lg font-semibold">Release Date: <span className="font-normal">{movie.releaseDate}</span></p>
            <p className="text-lg font-semibold">Formats: <span className="font-normal">{movie.formats.join(', ')}</span></p>
          </div>
          <p className="text-gray-700 dark:text-gray-300 mb-6">{movie.description}</p>
          <Link
            href={`/book/${id}`}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
          >
            Book Tickets
          </Link>
        </div>
      </div>
    </div>
  );
}
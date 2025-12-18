import Link from 'next/link';
import Image from 'next/image';

const MovieCard = ({ movie }) => {
  return (
    <Link href={`/movie/${movie.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
        <Image
          src={movie.image}
          alt={movie.title}
          width={300}
          height={450}
          className="w-full h-64 object-cover"
        />
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{movie.title}</h3>
          <p className="text-yellow-500 font-bold">Rating: {movie.rating}/10</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
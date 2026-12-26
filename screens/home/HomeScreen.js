import MovieList from '../../components/MovieList';
import usePaginatedMovies from '../../hooks/usePaginatedMovies';
import { getPopularMovies } from '../../services/movieService';

export default function HomeScreen({ navigation }) {
  const list = usePaginatedMovies(getPopularMovies);

  return (
    <MovieList {...list} onSelect={(movieId) => navigation.navigate('MovieDetails', { movieId })} />
  );
}

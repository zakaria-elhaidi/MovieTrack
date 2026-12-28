import { useState, useEffect } from 'react';
import { ScrollView, View, Text, Image, Button, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { getMovieDetails } from '../../services/movieService';
import { IMAGE_URL } from '../../constants/config';
import { addToWatchlist, removeFromWatchlist } from '../../store/watchlistSlice';
import { addToWatched } from '../../store/watchedSlice';

export default function MovieDetailsScreen({ route }) {
  const { movieId } = route.params;
  const dispatch = useDispatch();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setMovie(null);
    setError(null);
    getMovieDetails(movieId)
      .then((data) => active && setMovie(data))
      .catch((e) => active && setError(e.message));
    return () => { active = false; };
  }, [movieId, attempt]);

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
        <Button title="Réessayer" onPress={() => setAttempt(attempt + 1)} />
      </View>
    );
  }
  if (!movie) return <ActivityIndicator style={styles.center} size="large" />;

  // Formater le film au format commun utilisé dans Redux (avec genre_ids)
  function createMovieForStore(movieData) {
    return {
      id: movieData.id,
      title: movieData.title,
      overview: movieData.overview,
      poster_path: movieData.poster_path,
      release_date: movieData.release_date,
      vote_average: movieData.vote_average,
      genre_ids: movieData.genres ? movieData.genres.map((genre) => genre.id) : [],
      genres: movieData.genres || [],
    };
  }

  const handleAddToWatchlist = () => {
    const movieToSave = createMovieForStore(movie);
    dispatch(addToWatchlist(movieToSave));
    Alert.alert('Watchlist', 'Film ajouté à votre Watchlist.');
  };

  const handleMarkAsWatched = () => {
    const movieToSave = createMovieForStore(movie);
    dispatch(addToWatched(movieToSave));
    dispatch(removeFromWatchlist(movie.id));
    Alert.alert('Vu', 'Film ajouté à vos films vus.');
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {movie.poster_path && (
        <Image source={{ uri: IMAGE_URL + movie.poster_path }} style={styles.poster} />
      )}
      <Text style={styles.title}>{movie.title}</Text>
      <Text>Sortie : {movie.release_date ? movie.release_date.split('-').reverse().join('/') : 'inconnue'}</Text>
      <Text>Note : {movie.vote_average.toFixed(1)} / 10</Text>
      <Text>Genres : {(movie.genres ? movie.genres.map((g) => g.name).join(', ') : '') || 'non renseignés'}</Text>
      <Text style={styles.synopsis}>{movie.overview || 'Synopsis non disponible.'}</Text>
      <View style={styles.buttons}>
        <Button title="Watchlist" onPress={handleAddToWatchlist} />
        <Button title="Vu" onPress={handleMarkAsWatched} />
      </View>
      <Text style={styles.source}>Données fournies par TMDB</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { padding: 16 },
  poster: { width: 220, height: 330, alignSelf: 'center', borderRadius: 10 },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 12 },
  synopsis: { marginTop: 12, lineHeight: 22 },
  buttons: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 },
  source: { textAlign: 'center', color: '#777' },
});

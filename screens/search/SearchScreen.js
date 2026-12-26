import { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SearchBar from '../../components/SearchBar';
import MovieList from '../../components/MovieList';
import usePaginatedMovies from '../../hooks/usePaginatedMovies';
import { searchMovies } from '../../services/movieService';

export default function SearchScreen({ navigation }) {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');

  // Attendre 500 ms après la dernière lettre avant de chercher
  useEffect(() => {
    const timer = setTimeout(() => setQuery(text.trim()), 500);
    return () => clearTimeout(timer);
  }, [text]);

  const fetchPage = useMemo(
    () => (query ? (page) => searchMovies(query, page) : null),
    [query]
  );
  const list = usePaginatedMovies(fetchPage);

  return (
    <View style={styles.screen}>
      <SearchBar value={text} onChangeText={setText} />
      {query ? (
        <MovieList {...list} onSelect={(movieId) => navigation.navigate('MovieDetails', { movieId })} />
      ) : (
        <Text style={styles.hint}>Tapez un titre pour chercher un film.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  hint: { textAlign: 'center', marginTop: 40 },
});

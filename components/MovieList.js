import { FlatList, View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';
import MovieCard from './MovieCard';

export default function MovieList({ movies, loading, loaded, error, loadMore, retry, onSelect }) {
  const footer = (
    <View style={styles.footer}>
      {loading && <ActivityIndicator size="large" />}
      {error && (
        <>
          <Text style={styles.text}>{error}</Text>
          <Button title="Réessayer" onPress={retry} />
        </>
      )}
      {loaded && !loading && movies.length === 0 && <Text style={styles.text}>Aucun film trouvé.</Text>}
    </View>
  );

  return (
    <FlatList
      data={movies}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <MovieCard movie={item} onPress={() => onSelect(item.id)} />}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={footer}
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  footer: { padding: 20 },
  text: { textAlign: 'center', marginBottom: 10 },
});

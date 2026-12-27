import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import MovieCard from '../../components/MovieCard';
import { removeFromWatchlist } from '../../store/watchlistSlice';
import { addToWatched } from '../../store/watchedSlice';

export default function WatchlistScreen({ navigation }) {
  const dispatch = useDispatch();
  const watchlist = useSelector((state) => state.watchlist.items);

  function handleMarkAsWatched(movie) {
    dispatch(addToWatched(movie));
    dispatch(removeFromWatchlist(movie.id));
  }

  function handleRemove(movieId) {
    dispatch(removeFromWatchlist(movieId));
  }

  if (watchlist.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Aucun film dans votre Watchlist.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={watchlist}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <MovieCard
              movie={item}
              onPress={() =>
                navigation.navigate('MovieDetails', { movieId: item.id })
              }
            />
            <View style={styles.buttons}>
              <Button
                title="Marquer comme vu"
                onPress={() => handleMarkAsWatched(item)}
              />
              <Button
                title="Supprimer"
                color="#C62828"
                onPress={() => handleRemove(item.id)}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B6B75',
    textAlign: 'center',
  },
  itemContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 8,
    paddingBottom: 10,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 4,
  },
});

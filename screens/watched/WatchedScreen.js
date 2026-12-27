import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import MovieCard from '../../components/MovieCard';
import { removeFromWatched } from '../../store/watchedSlice';

export default function WatchedScreen({ navigation }) {
  const dispatch = useDispatch();
  const watched = useSelector((state) => state.watched.items);

  function handleRemove(movieId) {
    dispatch(removeFromWatched(movieId));
  }

  if (watched.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Aucun film vu pour le moment.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={watched}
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
                title="Supprimer de l'historique"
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
    justifyContent: 'center',
    marginTop: 4,
  },
});

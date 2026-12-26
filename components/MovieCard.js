import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { IMAGE_URL } from '../constants/config';

export default function MovieCard({ movie, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {movie.poster_path ? (
        <Image source={{ uri: IMAGE_URL + movie.poster_path }} style={styles.poster} />
      ) : (
        <View style={styles.poster} />
      )}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{movie.title}</Text>
        <Text style={styles.note}>★ {movie.vote_average.toFixed(1)} / 10</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: 12, alignItems: 'center' },
  poster: { width: 80, height: 120, borderRadius: 6, backgroundColor: '#ccc' },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 17, fontWeight: 'bold' },
  note: { marginTop: 8, color: '#8a6100' },
});

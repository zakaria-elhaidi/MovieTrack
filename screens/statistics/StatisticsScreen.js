import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { useTheme as useNavTheme } from '@react-navigation/native';
import { useLanguage } from '../../context/LanguageContext';
import { countWatched, favoriteGenres } from '../../utils/statistics';

const TEXTS = {
  fr: { seen: 'Films vus', genre: 'Genre préféré', empty: 'Marquez un film comme vu pour voir vos statistiques.', none: 'Inconnu' },
  en: { seen: 'Movies watched', genre: 'Favorite genre', empty: 'Mark a movie as watched to see your statistics.', none: 'Unknown' },
};

// Composant réutilisable qui reçoit ses données par les props
function StatCard({ label, value, color, borderColor }) {
  return (
    <View style={[styles.card, { borderColor }]}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

export default function StatisticsScreen() {
  const films = useSelector((state) => state.watched.films);
  const { language } = useLanguage();
  const { colors } = useNavTheme();
  const t = TEXTS[language] || TEXTS.fr;

  // Recalculé seulement quand la liste des films vus change
  const stats = useMemo(
    () => ({ count: countWatched(films), genres: favoriteGenres(films) }),
    [films]
  );

  const color = { color: colors.text };

  if (stats.count === 0) {
    return (
      <View style={styles.center}>
        <Text style={[styles.label, color]}>{t.empty}</Text>
      </View>
    );
  }

  return (
    <View style={styles.center}>
      <StatCard label={t.seen} value={stats.count} color={colors.text} borderColor={colors.border} />
      <StatCard label={t.genre} value={stats.genres.join(', ') || t.none} color={colors.text} borderColor={colors.border} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, flexDirection: 'column', justifyContent: 'center', padding: 24, gap: 16 },
  card: { alignItems: 'center', padding: 24, borderWidth: 1, borderRadius: 12 },
  value: { fontSize: 36, fontWeight: '700', textAlign: 'center' },
  label: { fontSize: 18, textAlign: 'center' },
});

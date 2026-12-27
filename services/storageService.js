import AsyncStorage from '@react-native-async-storage/async-storage';

export async function loadUserLists(uid) {
  const userId = uid || 'guest';
  const watchlistKey = `watchlist_${userId}`;
  const watchedKey = `watched_${userId}`;

  try {
    const savedWatchlist = await AsyncStorage.getItem(watchlistKey);
    const savedWatched = await AsyncStorage.getItem(watchedKey);

    let watchlist = [];
    if (savedWatchlist !== null) {
      watchlist = JSON.parse(savedWatchlist);
    }

    let watched = [];
    if (savedWatched !== null) {
      watched = JSON.parse(savedWatched);
    }

    return { watchlist, watched };
  } catch (error) {
    console.error('Erreur lors du chargement des listes :', error);
    return { watchlist: [], watched: [] };
  }
}

export async function saveUserLists(uid, watchlist, watched) {
  const userId = uid || 'guest';
  const watchlistKey = `watchlist_${userId}`;
  const watchedKey = `watched_${userId}`;

  try {
    const watchlistText = JSON.stringify(watchlist);
    const watchedText = JSON.stringify(watched);

    await AsyncStorage.setItem(watchlistKey, watchlistText);
    await AsyncStorage.setItem(watchedKey, watchedText);
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des listes :', error);
  }
}

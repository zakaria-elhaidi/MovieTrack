// Nombre de films vus
export const countWatched = (films) => films.length;

// Genre(s) préféré(s) : ceux qui apparaissent le plus souvent
export const favoriteGenres = (films) => {
  // map : la liste des genres de chaque film ; reduce : une seule liste
  const genres = films
    .map((film) => film.genres || [])
    .reduce((all, list) => all.concat(list), [])
    .map((genre) => (typeof genre === 'string' ? genre : genre.name));

  // reduce : compter chaque genre, ex. { Drame: 2, Action: 1 }
  const counts = genres.reduce((result, name) => {
    result[name] = (result[name] || 0) + 1;
    return result;
  }, {});

  const names = Object.keys(counts);
  const max = names.reduce((best, name) => Math.max(best, counts[name]), 0);

  // filter : garder les genres qui atteignent le maximum
  return names.filter((name) => counts[name] === max);
};

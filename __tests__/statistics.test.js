import { countWatched, favoriteGenres } from '../utils/statistics';

test('liste vide', () => {
  expect(countWatched([])).toBe(0);
  expect(favoriteGenres([])).toEqual([]);
});

test('genre le plus fréquent', () => {
  const films = [{ genres: ['Action', 'Drame'] }, { genres: [{ name: 'Drame' }] }];
  expect(countWatched(films)).toBe(2);
  expect(favoriteGenres(films)).toEqual(['Drame']);
});

test('égalité entre genres', () => {
  expect(favoriteGenres([{ genres: ['Action', 'Drame'] }])).toEqual(['Action', 'Drame']);
});

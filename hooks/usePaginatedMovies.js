import { useState, useEffect, useCallback, useRef } from 'react';

// fetchPage(page) renvoie une page TMDB ; null = rien à charger
export default function usePaginatedMovies(fetchPage) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const requestId = useRef(0); // pour ignorer les réponses périmées
  const busy = useRef(false); // évite de charger deux fois la même page

  const load = useCallback(async (nextPage) => {
    if (!fetchPage) return;
    const id = ++requestId.current;
    busy.current = true;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPage(nextPage);
      if (id !== requestId.current) return;
      setMovies((old) => {
        if (nextPage === 1) return data.results;
        const fresh = data.results.filter((m) => !old.some((o) => o.id === m.id));
        return [...old, ...fresh];
      });
      setPage(nextPage);
      setTotalPages(Math.min(data.total_pages, 500)); // limite de TMDB
    } catch (e) {
      if (id === requestId.current) setError(e.message);
    } finally {
      if (id === requestId.current) {
        busy.current = false;
        setLoading(false);
      }
    }
  }, [fetchPage]);

  useEffect(() => {
    requestId.current++;
    busy.current = false;
    setMovies([]);
    setPage(0);
    setTotalPages(1);
    setError(null);
    setLoading(false);
    load(1);
  }, [load]);

  const loadMore = () => {
    if (!busy.current && !error && page > 0 && page < totalPages) load(page + 1);
  };
  const retry = () => load(page + 1);

  return { movies, loading, error, loaded: page > 0, loadMore, retry };
}

import { useEffect, useState } from 'react';

const SEARCH_ENDPOINT = 'https://openlibrary.org/search.json';

export function useBookSearch(query) {
  const [result, setResult] = useState({ query: '', books: [], error: null });

  useEffect(() => {
    if (!query) return;

    let ignore = false;

    const url = `${SEARCH_ENDPOINT}?q=${encodeURIComponent(query)}`;

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Search failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (ignore) return;
        setResult({ query, books: data.docs ?? [], error: null });
      })
      .catch((err) => {
        if (ignore) return;
        setResult({ query, books: [], error: err.message });
      });

    return () => {
      ignore = true;
    };
  }, [query]);

  const loading = query !== '' && result.query !== query;
  const noResultsYet = query === '' || loading;

  return {
    books: noResultsYet ? [] : result.books,
    loading,
    error: noResultsYet ? null : result.error,
    hasSearched: query !== '',
  };
}

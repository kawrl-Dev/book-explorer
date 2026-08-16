import { useState } from 'react';
import { Container } from 'react-bootstrap';
import SearchBar from '../components/SearchBar';
import BookList from '../components/BookList';
import { useBookSearch } from '../hooks/useBookSearch';

export default function SearchPage() {
  const [inputValue, setInputValue] = useState('');
  const [query, setQuery] = useState('');

  const { books, loading, error, hasSearched } = useBookSearch(query);

  function handleSubmit() {
    setQuery(inputValue.trim());
  }

  return (
    <Container>
      <SearchBar
        value={inputValue}
        onChange={setInputValue}
        onSubmit={handleSubmit}
        loading={loading}
      />

      <BookList
        books={books}
        loading={loading}
        error={error}
        hasSearched={hasSearched}
      />
    </Container>
  );
}

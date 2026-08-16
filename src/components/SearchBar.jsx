import { Button, Form, InputGroup } from 'react-bootstrap';

export default function SearchBar({ value, onChange, onSubmit, loading }) {
  function handleSubmit(e) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <InputGroup size="lg">
        <Form.Control
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by title or author (e.g. &quot;dune&quot;)"
          aria-label="Search for a book"
        />
        <Button type="submit" variant="primary" disabled={loading || value.trim() === ''}>
          {loading ? 'Searching…' : 'Search'}
        </Button>
      </InputGroup>
    </Form>
  );
}

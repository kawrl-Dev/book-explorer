import { Alert, Col, Row, Spinner } from 'react-bootstrap';
import BookCard from './BookCard';

export default function BookList({ books, loading, error, hasSearched }) {
  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Loading…</span>
        </Spinner>
        <p className="text-muted mt-2">Searching Open Library…</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger">
        Something went wrong: {error}
      </Alert>
    );
  }

  if (!hasSearched) {
    return (
      <p className="text-muted text-center py-5">
        Search for a title or author above to get started.
      </p>
    );
  }

  if (books.length === 0) {
    return <p className="text-muted text-center py-5">No books found.</p>;
  }

  return (
    <Row xs={2} sm={3} md={4} lg={5} className="g-3">
      {books.map((book) => (
        <Col key={book.key}>
          <BookCard book={book} />
        </Col>
      ))}
    </Row>
  );
}

import { Card } from 'react-bootstrap';
import { Link } from 'react-router';
import { formatAuthors, getCoverUrl, getWorkId } from '../utils/openLibrary';

export default function BookCard({ book }) {
  const workId = getWorkId(book.key);
  const coverUrl = getCoverUrl(book.cover_i);

  return (
    <Link
      to={`/book/${workId}`}
      state={{ book }}
      className="text-decoration-none text-reset"
    >
      <Card className="h-100 shadow-sm book-card">
        {coverUrl ? (
          <Card.Img
            variant="top"
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            className="book-card__cover"
          />
        ) : (
          <div className="book-card__cover book-card__cover--placeholder">
            No Cover
          </div>
        )}
        <Card.Body className="d-flex flex-column">
          <Card.Title className="fs-6">{book.title}</Card.Title>
          <Card.Text className="text-muted small mb-1">
            {formatAuthors(book.author_name)}
          </Card.Text>
          <Card.Text className="text-muted small mt-auto">
            {book.first_publish_year ?? 'Year unknown'}
          </Card.Text>
        </Card.Body>
      </Card>
    </Link>
  );
}

import { Alert, Badge, Button, Col, Container, Row, Spinner } from 'react-bootstrap';
import { Link, useLocation, useParams } from 'react-router';
import { useBookDetails } from '../hooks/useBookDetails';
import { formatAuthors, getCoverUrl } from '../utils/openLibrary';

function getDescriptionText(description) {
  if (!description) return null;
  return typeof description === 'string' ? description : description.value;
}

export default function BookDetails() {
  const { workId } = useParams();
  const location = useLocation();

  const searchResult = location.state?.book;

  const { data: work, loading, error } = useBookDetails(workId);

  const title = work?.title ?? searchResult?.title ?? 'Book details';
  const authors = searchResult ? formatAuthors(searchResult.author_name) : null;
  const year = searchResult?.first_publish_year;
  const coverUrl = getCoverUrl(searchResult?.cover_i) ?? getCoverUrl(work?.covers?.[0]);
  const description = getDescriptionText(work?.description);

  return (
    <Container>
      <Button as={Link} to="/" variant="outline-secondary" className="mb-4">
        ← Back to search
      </Button>

      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Loading…</span>
          </Spinner>
        </div>
      )}

      {error && <Alert variant="danger">Could not load this book: {error}</Alert>}

      {!loading && !error && (
        <Row className="g-4">
          <Col xs={12} md={4} lg={3}>
            {coverUrl ? (
              <img src={coverUrl} alt={`Cover of ${title}`} className="img-fluid rounded shadow-sm" />
            ) : (
              <div className="book-card__cover book-card__cover--placeholder rounded">
                No Cover
              </div>
            )}
          </Col>

          <Col xs={12} md={8} lg={9}>
            <h1 className="h3">{title}</h1>
            {authors && <p className="text-muted mb-1">by {authors}</p>}
            {year && <p className="text-muted">First published {year}</p>}

            {work?.editionCount != null && (
              <p>
                <Badge bg="secondary">{work.editionCount} edition{work.editionCount === 1 ? '' : 's'}</Badge>
              </p>
            )}

            {description && (
              <>
                <h2 className="h5 mt-4">Description</h2>
                <p>{description}</p>
              </>
            )}

            {work?.subjects?.length > 0 && (
              <>
                <h2 className="h5 mt-4">Subjects</h2>
                <div className="d-flex flex-wrap gap-2">
                  {work.subjects.slice(0, 20).map((subject) => (
                    <Badge key={subject} bg="light" text="dark" className="border">
                      {subject}
                    </Badge>
                  ))}
                </div>
              </>
            )}
          </Col>
        </Row>
      )}
    </Container>
  );
}

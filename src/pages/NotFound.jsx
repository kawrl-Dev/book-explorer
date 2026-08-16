import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router';

export default function NotFound() {
  return (
    <Container className="text-center py-5">
      <h1 className="h3">Page not found</h1>
      <p className="text-muted">Nothing here matched that URL.</p>
      <Button as={Link} to="/" variant="primary">
        Back to search
      </Button>
    </Container>
  );
}

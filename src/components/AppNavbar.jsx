import { Badge, Button, Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router';
import { usePWA } from '../hooks/usePWA';
import '../css/AppNavbar.css';

export default function AppNavbar() {
  const { isInstallable, installApp, isOnline } = usePWA();

  return (
    <Navbar bg="bg-tertiary" expand="sm" className="mb-4 shadow-sm AppNavbar">
      <Container>
        <Navbar.Brand as={Link} to="/">
          📚 Book Explorer
        </Navbar.Brand>
        <Nav className="ms-auto align-items-center gap-2">
          <Badge bg={isOnline ? 'success' : 'danger'}>
            {isOnline ? 'Online' : 'Offline'}
          </Badge>
          {isInstallable && (
            <Button size="sm" variant="light" onClick={installApp}>
              📲 Install
            </Button>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}

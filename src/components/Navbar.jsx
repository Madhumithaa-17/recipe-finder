import React, { useContext } from 'react';
import { Navbar, Nav, Container, Badge, Button } from 'react-bootstrap';
import { FaUtensils } from 'react-icons/fa';
import { NavLink, useNavigate } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';

const CustomNavbar = () => {
  const { favorites } = useContext(FavoritesContext);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); 
  };

  return (
    <Navbar expand="lg" sticky="top" className="bg-white py-2 shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold" style={{ color: '#FF6B35', fontSize: '1.4rem' }}>
          <FaUtensils className="me-2" /> TastyBites
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/categories">Categories</Nav.Link>
            <Nav.Link as={NavLink} to="/favorites">
              Favorites <Badge bg="danger" pill className="ms-1">{favorites.length}</Badge>
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about">About</Nav.Link>
            
            {isAuthenticated && (
              <>
                <div className="vr mx-2"></div>
                <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
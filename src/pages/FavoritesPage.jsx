import React, { useContext } from 'react';
import { Container, Row } from 'react-bootstrap';
import CustomNavbar from '../components/Navbar';
import RecipeCard from '../components/RecipeCard';
import { FavoritesContext } from '../context/FavoritesContext';

const FavoritesPage = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <>
      <CustomNavbar />
      <Container className="py-5">
        <h4 className="fw-bold mb-4">My Favorites ❤️</h4>
        {favorites.length === 0 ? (
          <p className="text-muted">No favorites yet.</p>
        ) : (
          <Row>
            {favorites.map(meal => <RecipeCard key={meal.idMeal} recipe={meal} />)}
          </Row>
        )}
      </Container>
    </>
  );
};

export default FavoritesPage;
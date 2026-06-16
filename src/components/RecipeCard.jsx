import React, { useContext } from 'react';
import { Card, Col } from 'react-bootstrap';
import { FaHeart, FaClock, FaStar, FaFire } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';

const RecipeCard = ({ recipe }) => {
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);
  const navigate = useNavigate();


  const getTimeAndDifficulty = (id) => {
    const times = ['15 mins', '20 mins', '25 mins', '30 mins', '35 mins', '40 mins', '45 mins', '60 mins'];
    const difficulties = ['Easy', 'Medium', 'Easy', 'Easy', 'Medium', 'Hard', 'Easy', 'Medium'];
    
    const index = parseInt(id.slice(-1)) % times.length;
    return { 
      time: times[index], 
      difficulty: difficulties[index] 
    };
  };

  
  const getRating = (id) => {
    const lastDigit = parseInt(id.slice(-1));
    const ratings = [3.5, 3.8, 4.0, 4.2, 4.3, 4.5, 4.7, 4.8, 4.9, 5.0];
    return ratings[lastDigit % ratings.length];
  };

  
  const getDifficultyColor = (diff) => {
    if (diff === 'Easy') return 'text-success';
    if (diff === 'Medium') return 'text-warning';
    return 'text-danger';
  };

  const { time, difficulty } = getTimeAndDifficulty(recipe.idMeal);
  const rating = getRating(recipe.idMeal);

  return (
    <Col sm={6} md={4} lg={3} className="mb-4">
      <Card 
        className="recipe-card" 
        onClick={() => navigate(`/recipe/${recipe.idMeal}`)} 
        style={{ cursor: 'pointer' }}
      >
        <div className="card-img-wrapper">
          <Card.Img variant="top" src={recipe.strMealThumb} />
          <button 
            className={`fav-btn-overlay ${isFavorite(recipe.idMeal) ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); toggleFavorite(recipe); }}
          >
            <FaHeart />
          </button>
        </div>
        <div className="recipe-details">
          <Card.Title className="h6 fw-bold text-truncate">{recipe.strMeal}</Card.Title>
          <div className="recipe-meta">
            <div className="meta-item">
              <FaClock className="me-1" /> {time}
            </div>
            <div className={`meta-item ${getDifficultyColor(difficulty)}`}>
              <FaFire className="me-1" /> {difficulty}
            </div>
            <div className="meta-item text-warning">
              <FaStar className="me-1" /> {rating}
            </div>
          </div>
        </div>
      </Card>
    </Col>
  );
};

export default RecipeCard;
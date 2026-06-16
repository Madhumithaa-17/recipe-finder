import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Tabs, Tab, Badge, Button } from 'react-bootstrap';
import { FaArrowLeft, FaClock, FaFire, FaStar, FaHeart } from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FavoritesContext } from '../context/FavoritesContext';
import LoadingSpinner from '../components/LoadingSpinner';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);
  const navigate = useNavigate();
  
  
  const getTimeAndDifficulty = (recipeId) => {
    const times = ['15 mins', '20 mins', '25 mins', '30 mins', '35 mins', '40 mins', '45 mins', '60 mins'];
    const difficulties = ['Easy', 'Medium', 'Easy', 'Easy', 'Medium', 'Hard', 'Easy', 'Medium'];
    const index = parseInt(recipeId.slice(-1)) % times.length;
    return { 
      time: times[index], 
      difficulty: difficulties[index] 
    };
  };

  const getRating = (recipeId) => {
    const lastDigit = parseInt(recipeId.slice(-1));
    const ratings = [3.5, 3.8, 4.0, 4.2, 4.3, 4.5, 4.7, 4.8, 4.9, 5.0];
    return ratings[lastDigit % ratings.length];
  };

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        setRecipe(res.data.meals[0]);
      } catch (error) { console.error(error); }
      setLoading(false);
    };
    fetchRecipe();
  }, [id]);

  if (loading) return <div className="text-center py-5"><LoadingSpinner /></div>;
  if (!recipe) return <div className="text-center py-5">Recipe not found</div>;

  const { time, difficulty } = getTimeAndDifficulty(id);
  const rating = getRating(id);

  const getDifficultyColor = (diff) => {
    if (diff === 'Easy') return 'text-success';
    if (diff === 'Medium') return 'text-warning';
    return 'text-danger';
  };

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      if (recipe[`strIngredient${i}`]) {
        ingredients.push({ name: recipe[`strIngredient${i}`], measure: recipe[`strMeasure${i}`] });
      }
    }
    return ingredients;
  };

  const ingredients = getIngredients();

  return (
    <>
      <Container className="py-4">
        <Button variant="link" onClick={() => navigate(-1)} className="ps-0 mb-3 fs-5 text-dark">
          <FaArrowLeft className="me-2" /> Back
        </Button>
        <Row>
          <Col lg={5} className="mb-4">
            <div className="position-relative rounded-3 overflow-hidden shadow-sm">
              <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-100" />
              <button className="fav-btn-overlay position-absolute" style={{ top: '15px', right: '15px' }}
                onClick={() => toggleFavorite(recipe)}>
                <FaHeart className={isFavorite(recipe.idMeal) ? 'text-danger' : ''} />
              </button>
            </div>
          </Col>
          <Col lg={7}>
            <h3 className="fw-bold mb-3">{recipe.strMeal}</h3>
            
          
            <div className="d-flex gap-3 mb-4 text-muted small flex-wrap">
              <span className="d-flex align-items-center gap-1">
                <FaClock /> {time}
              </span>
              <span className={`d-flex align-items-center gap-1 ${getDifficultyColor(difficulty)}`}>
                <FaFire /> {difficulty}
              </span>
              <span className="d-flex align-items-center gap-1 text-warning">
                <FaStar /> {rating}
              </span>
            </div>

            <Tabs defaultActiveKey="overview" className="mb-3" fill>
              <Tab eventKey="overview" title="Overview">
                <div className="p-3 bg-white rounded shadow-sm">
                  <p className="text-muted small">{recipe.strInstructions.substring(0, 300)}...</p>
                  {recipe.strCategory && <Badge bg="light" text="dark" className="mt-2">{recipe.strCategory}</Badge>}
                </div>
              </Tab>
              <Tab eventKey="ingredients" title="Ingredients">
                <ul className="list-unstyled small text-muted mb-0">
                  {ingredients.map((ing, i) => <li key={i} className="mb-2">• {ing.measure} {ing.name}</li>)}
                </ul>
              </Tab>
              <Tab eventKey="instructions" title="Instructions">
                <div className="text-muted small" style={{ whiteSpace: 'pre-line', lineHeight: '1.6' }}>
                  {recipe.strInstructions}
                </div>
              </Tab>
            </Tabs>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default RecipeDetailPage;
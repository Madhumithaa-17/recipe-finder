import React, { useState, useEffect } from 'react';
import { Container, Row, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaTimes } from 'react-icons/fa';
import RecipeCard from '../components/RecipeCard';

const AllRecipesPage = () => {
  const [allRecipes, setAllRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(24); 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllRecipes = async () => {
      setLoading(true);
      try {
        const results = await Promise.all(
          Array(48).fill(null).map(() => axios.get('https://www.themealdb.com/api/json/v1/1/random.php'))
        );
        const fetchedRecipes = results.map(res => res.data.meals[0]);
        const uniqueRecipes = fetchedRecipes.filter(
          (recipe, index, self) => index === self.findIndex(r => r.idMeal === recipe.idMeal)
        );
        setAllRecipes(uniqueRecipes);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
      setLoading(false);
    };

    fetchAllRecipes();
  }, []);

  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 12, allRecipes.length));
  };

  return (
    <>
      <Container className="py-5">
        
        
        <div className="page-header-wrapper d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0">All Recipes</h2>
          <button 
            className="page-cancel-btn-inline" 
            onClick={() => navigate('/about')} 
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="danger" />
            <p className="text-muted mt-3">Loading delicious recipes...</p>
          </div>
        ) : (
          <>
            <p className="text-muted mb-4">
              Showing {Math.min(displayCount, allRecipes.length)} of {allRecipes.length} recipes
            </p>
            
            <Row>
              {allRecipes.slice(0, displayCount).map(meal => (
                <RecipeCard key={meal.idMeal} recipe={meal} />
              ))}
            </Row>

            {displayCount < allRecipes.length && (
              <div className="text-center mt-5">
                <button 
                  className="btn btn-primary btn-primary-custom"
                  onClick={loadMore}
                >
                  Load More Recipes
                </button>
              </div>
            )}
          </>
        )}
      </Container>
    </>
  );
};

export default AllRecipesPage;
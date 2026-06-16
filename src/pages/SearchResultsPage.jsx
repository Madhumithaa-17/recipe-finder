import React, { useState, useEffect } from 'react';
import { Container, Row, Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaTimes } from 'react-icons/fa';
import RecipeCard from '../components/RecipeCard';

const SearchResultsPage = () => {
  const { term } = useParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSearch = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`);
        setMeals(res.data.meals || []);
      } catch (error) {
        setMeals([]);
      }
      setLoading(false);
    };
    fetchSearch();
  }, [term]);

  return (
    <>
      <Container className="py-5">
        
      
        <div className="page-header-wrapper d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0">Results for "{term}"</h4>
          <button 
            className="page-cancel-btn-inline" 
            onClick={() => navigate('/')} 
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="danger" />
          </div>
        ) : meals.length === 0 ? (
          <p className="text-muted">No recipes found. Try "Chicken", "Pasta", or "Cake".</p>
        ) : (
          <Row>{meals.map(meal => <RecipeCard key={meal.idMeal} recipe={meal} />)}</Row>
        )}
      </Container>
    </>
  );
};

export default SearchResultsPage;
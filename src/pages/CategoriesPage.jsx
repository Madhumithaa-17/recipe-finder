import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaTimes } from 'react-icons/fa';
import CustomNavbar from '../components/Navbar';
import RecipeCard from '../components/RecipeCard';

const CategoriesPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoryMap = {
    'beef': 'Beef', 'chicken': 'Chicken', 'dessert': 'Dessert', 'pasta': 'Pasta',
    'seafood': 'Seafood', 'vegan': 'Vegan', 'vegetarian': 'Vegetarian', 'breakfast': 'Breakfast'
  };

  useEffect(() => {
    const fetchCategory = async () => {
      setLoading(true);
      try {
        const apiCat = categoryMap[category] || category;
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${apiCat}`);
        setRecipes(res.data.meals || []);
      } catch (error) {
        setRecipes([]);
      }
      setLoading(false);
    };
    fetchCategory();
  }, [category]);


  if (category) {
    return (
      <Container className="py-5">
        
    
        <div className="page-header-wrapper d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0 text-capitalize">{category} Recipes</h4>
          <button 
            className="page-cancel-btn-inline" 
            onClick={() => navigate('/categories')} 
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>
        
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="danger" />
          </div>
        ) : recipes.length === 0 ? (
          <p className="text-muted">No recipes found in this category.</p>
        ) : (
          <Row>
            {recipes.map(meal => <RecipeCard key={meal.idMeal} recipe={meal} />)}
          </Row>
        )}
      </Container>
    );
  }

  
  return (
    <>
      <CustomNavbar />
      <Container className="py-5">
        
        
        <div className="page-header-wrapper d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0">All Categories</h4>
       
        </div>

        <Row>
          {Object.keys(categoryMap).map((key, idx) => (
            <Col xs={6} sm={4} md={3} key={idx} className="mb-3">
              <div 
                className="category-card" 
                style={{ minHeight: '120px' }} 
                onClick={() => navigate(`/categories/${key}`)}
              >
                <div className="category-icon-bg" style={{ backgroundColor: '#FFF3E0', fontSize: '2rem' }}>
                  {['🥩','🍗','🍰','🍝','🐟','🌱','🥬','🍳'][idx]}
                </div>
                <h6 className="fw-bold text-capitalize">{key}</h6>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default CategoriesPage;
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CustomNavbar from '../components/Navbar';
import RecipeCard from '../components/RecipeCard';

const HomePage = () => {
  const [meals, setMeals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false);
  const navigate = useNavigate();

  const fetchMeals = async () => {
  try {
    const results = await Promise.all(
      Array(12).fill(null).map(() => axios.get('https://www.themealdb.com/api/json/v1/1/random.php'))
    );
    const fetchedMeals = results.map(res => res.data.meals[0]);
    
  
    const uniqueMeals = fetchedMeals.filter(
      (meal, index, self) => index === self.findIndex(m => m.idMeal === meal.idMeal)
    );
    
    setMeals(uniqueMeals);
  } catch (error) { 
    console.error(error); 
  }
};

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) navigate(`/search/${encodeURIComponent(searchTerm)}`);
  };

  useEffect(() => { fetchMeals(); }, []);

  
  const allCategories = [
    { name: 'Beef', color: '#FFF3E0', icon: '🥩' },
    { name: 'Chicken', color: '#E8F5E9', icon: '🍗' },
    { name: 'Dessert', color: '#FFEBEE', icon: '🍰' },  
    { name: 'Pasta', color: '#FFF8E1', icon: '🍝' },
    { name: 'Seafood', color: '#E0F7FA', icon: '🐟' },
    { name: 'Vegan', color: '#E8EAF6', icon: '🌱' },    
    { name: 'Vegetarian', color: '#F3E5F5', icon: '🥬' },
    { name: 'Breakfast', color: '#FFF9C4', icon: '🍳' },
  ];

  const displayedCategories = showAllCategories ? allCategories : allCategories.slice(0, 4);

  return (
    <>
      <CustomNavbar />
      
      <section className="hero-section text-center">
        <Container>
          <h1>Discover Delicious Recipes</h1>
          <p>Find amazing recipes for every taste and skill level.</p>
          <form className="search-container" onSubmit={handleSearch}>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search recipes..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
            <button type="submit" className="search-btn">
              <FaSearch className="me-1" /> Search
            </button>
          </form>
        </Container>
      </section>

      <Container>
        <section className="section-spacing">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold fs-4">Browse by Categories</h5>
            <Button 
              variant="outline-danger" 
              size="sm" 
              onClick={() => setShowAllCategories(!showAllCategories)}
            >
              {showAllCategories ? 'Show Less' : 'View All'}
            </Button>
          </div>
          <Row>
            {displayedCategories.map((cat, idx) => (
              <Col xs={6} sm={4} md={3} lg={3} key={idx} className="mb-3">
                <div 
                  className="category-card" 
                  onClick={() => navigate(`/categories/${cat.name.toLowerCase()}`)}
                >
                  <div className="category-icon-bg" style={{ backgroundColor: cat.color }}>
                    {cat.icon}
                  </div>
                  <span className="fw-bold" style={{ fontSize: '0.9rem' }}>{cat.name}</span>
                </div>
              </Col>
            ))}
          </Row>
        </section>

        <section className="section-spacing">
          <h5 className="fw-bold fs-4 mb-3">Popular Recipes</h5>
          <Row>
            {meals.map(meal => <RecipeCard key={meal.idMeal} recipe={meal} />)}
          </Row>
        </section>
      </Container>

      <footer className="bg-dark text-white py-4 text-center">
        <Container>
          <h6 className="fw-bold mb-2">TastyBites</h6>
          <p className="small text-white-50 mb-2">Discover, cook, and enjoy amazing meals.</p>
        </Container>
      </footer>
    </>
  );
};

export default HomePage;
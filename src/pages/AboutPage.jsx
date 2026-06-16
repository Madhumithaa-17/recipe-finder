import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaUtensils, FaHeart, FaClock, FaUsers } from 'react-icons/fa';
import CustomNavbar from '../components/Navbar';

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <CustomNavbar />
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="text-center mb-5">
              <div className="mb-4">
                <FaUtensils size={80} color="#FF6B35" />
              </div>
              <h2 className="fw-bold mb-3 display-5">TastyBites</h2>
              <p className="lead text-muted">
                Your go-to destination for delicious recipes
              </p>
            </div>

            <div className="mb-4 p-4 bg-white rounded shadow-sm">
              <h5 className="fw-bold mb-3">About Us</h5>
              <p className="text-muted mb-3">
                Welcome to TastyBites! We're passionate about helping you discover, 
                cook, and enjoy amazing meals with easy step-by-step instructions.
              </p>
              <p className="text-muted">
                Whether you're a beginner or an experienced cook, our collection 
                of recipes has something for everyone. From quick weeknight dinners 
                to special occasion feasts, we've got you covered!
              </p>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-6">
                <div className="p-3 bg-white rounded text-center shadow-sm">
                  <FaHeart className="text-danger mb-2" size={30} />
                  <h6 className="fw-bold mb-1">500+</h6>
                  <small className="text-muted">Recipes</small>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 bg-white rounded text-center shadow-sm">
                  <FaUsers className="text-primary mb-2" size={30} />
                  <h6 className="fw-bold mb-1">10K+</h6>
                  <small className="text-muted">Happy Cooks</small>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 bg-white rounded text-center shadow-sm">
                  <FaClock className="text-warning mb-2" size={30} />
                  <h6 className="fw-bold mb-1">30 min</h6>
                  <small className="text-muted">Avg. Time</small>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 bg-white rounded text-center shadow-sm">
                  <FaUtensils className="text-success mb-2" size={30} />
                  <h6 className="fw-bold mb-1">50+</h6>
                  <small className="text-muted">Cuisines</small>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button variant="primary" className="btn-primary-custom" onClick={() => navigate('/all-recipes')}>
                Explore Recipes
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default AboutPage;
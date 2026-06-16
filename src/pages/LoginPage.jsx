import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUtensils, FaTimes, FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill all fields');
      return;
    }
    const success = login(email, password);
    if (success) {
      navigate('/', { replace: true }); 
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-bg"></div>
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="auth-card">
          <button className="auth-cancel-btn" onClick={() => navigate('/')} aria-label="Cancel">
            <FaTimes />
          </button>

          <div className="text-center mb-4">
            <FaUtensils size={45} color="#FF6B35" className="mb-2" />
            <h3 className="fw-bold mb-1">Welcome Back</h3>
            <p className="text-muted">Login to continue to TastyBites</p>
          </div>

          {error && <Alert variant="danger" className="mb-3 rounded-3">{error}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </Form.Group>
            
            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <div className="password-wrapper">
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="pe-5"
                />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
              </div>
            </Form.Group>
            
            <Button type="submit" className="w-100 btn-primary-custom">Login</Button>
          </Form>
          
          <p className="text-center mt-3 form-text">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </Container>
    </div>
  );
};

export default LoginPage;
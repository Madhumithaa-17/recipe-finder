import React from 'react';
import { Spinner } from 'react-bootstrap';

const LoadingSpinner = () => {
  return (
    <div className="text-center py-5">
      <Spinner animation="border" variant="danger" />
    </div>
  );
};

export default LoadingSpinner;
import React from 'react';
import { Link } from 'react-router-dom';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="text-center">
        {/* Error Icon */}
        <div className="text-6xl mb-4">😞</div>
        
        {/* Error Message */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Oops! Something went wrong
        </h1>
        
        <p className="text-gray-600 text-lg mb-8 max-w-md">
          We're sorry, but something unexpected happened. Please try again later.
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;
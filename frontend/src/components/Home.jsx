import React from 'react';
import PropTypes from 'prop-types';

// The component now accepts a prop called 'onNavigate'
const Home = ({ onNavigate }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center mt-36 mx-auto">
      <h1 className="text-3xl font-bold mb-4">Welcome to CurrencyX</h1>
      <p className="text-lg text-gray-600 mb-8">
        Use the navigation to find the currency converter or learn more about us.
      </p>
      
      {/* Navigation Button */}
      <button
        onClick={() => onNavigate('CurrencyConverter')} // Calls the navigation function
        className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        Go to Currency Converter
      </button>

    </div>
  );
};

Home.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};

export default Home;
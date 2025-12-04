import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center px-4">
      <section className="bg-white px-6 py-8 rounded-2xl shadow-xl max-w-2xl w-full text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">About Us</h1>
        <p className="text-gray-600 text-md leading-relaxed">
          Welcome to <span className="font-semibold text-blue-600">CurrencyX</span> — your trusted platform for real-time foreign exchange rates and global currency conversions.
          <br /><br />
          We aim to simplify currency conversion for travelers, businesses, and individuals by providing fast, accurate, and reliable exchange data. 
        </p>
        <div className="mt-8">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-md hover:bg-blue-700 transition-all">
            Learn More
          </button>
        </div>
      </section>
    </div>

    
  );
};

export default About;
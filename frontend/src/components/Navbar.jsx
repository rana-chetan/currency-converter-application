import React, { useState } from "react";
import PropTypes from "prop-types";

const navLinks = [
  { name: "Home", component: "Home" },
  { name: "Converter", component: "CurrencyConverter" },
  { name: "About", component: "About" },
];

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigation = (pageName) => {
    setCurrentPage(pageName);
    setIsOpen(false);
  };

  return (
    <nav className="bg-gray-900 p-4 shadow-xl fixed w-full top-0 z-20">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <button
          onClick={() => setCurrentPage("Home")}
          className="text-xl font-extrabold text-blue-400 hover:text-blue-200 flex items-center cursor-pointer transition-colors"
          aria-label="Go to Home Page"
        >
          <svg
            className="w-6 h-6 mr-1 text-blue-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          CurrencyX
        </button>

        {/* Hamburger Button for Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-400 hover:text-blue-300 focus:outline-none sm:hidden"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          )}
        </button>

        {/* Navigation Links */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } absolute sm:static top-16 left-0 sm:top-auto sm:left-auto sm:flex bg-gray-900 sm:bg-transparent w-full sm:w-auto text-center sm:space-x-4 transition-all duration-300`}
        >
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.component)}
              className={`block sm:inline-block py-2 px-3 w-full sm:w-auto rounded-md text-sm transition-all ${
                currentPage === link.component
                  ? "font-bold text-blue-400 bg-gray-800 sm:bg-transparent shadow-inner"
                  : "text-gray-400 hover:text-blue-100 hover:bg-gray-800 sm:hover:bg-transparent"
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  currentPage: PropTypes.string.isRequired,
  setCurrentPage: PropTypes.func.isRequired,
};

export default Navbar;

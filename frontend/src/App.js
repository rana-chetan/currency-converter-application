import React, { useState } from "react";
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import CurrencyConverter from "./components/CurrencyConverter";

// Mapping navigation links to components
const pageComponents = {
  Home: Home,
  About: About,
  CurrencyConverter: CurrencyConverter,
};

function App() {
  // State to manage which page is currently displayed
  const [currentPage, setCurrentPage] = useState('Home');

  // Determine which component to render
  const CurrentPageComponent = pageComponents[currentPage] || Home;

  return (
  <div className="min-h-screen bg-gray-50">
      {/* Navbar component is always visible */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Content Area */}
      <main className="container mx-auto p-4 flex justify-center items-start">
        <CurrentPageComponent onNavigate={setCurrentPage} />
      </main>
    </div>
  );
}

export default App;

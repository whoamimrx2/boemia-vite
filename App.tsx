import React from 'react';
import { Navbar } from './components/Navbar';
import { ProductPage } from './components/ProductPage';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      <ProductPage />
      <Footer />
    </div>
  );
};

export default App;
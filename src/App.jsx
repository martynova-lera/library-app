import React from 'react';
import Header from './components/header';
import Catalog from './components/catalog';
import Footer from './components/footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Catalog />
      </main>
      <Footer />
    </div>
  );
}

export default App;
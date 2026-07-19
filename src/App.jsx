import React from 'react';
import Header from './components/Header';
import ListaNoticias from './components/ListaNoticias';

function App() {
  return (
    <div className="app-layout">
      <Header />
      <ListaNoticias />
    </div>
  );
}

export default App;
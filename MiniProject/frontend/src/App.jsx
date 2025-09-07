import React from 'react';
import { BrowserRouter , Routes, Route } from 'react-router-dom';
// import ShowCardPage from './components/ShowCardPage';
import CardDetails from './components/CardDetail';
import HomePage from './pages/HomePage';
import './scss/main.scss';
import CardDescriptionPage from './pages/CardDescriptionPage';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/cards/:id' element={<CardDescriptionPage />} />
      </Routes>
    </BrowserRouter>
    // <CardDescriptionPage />
  );
};

export default App;

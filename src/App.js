import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import CarsPage from './pages/CarsPage';
import BookingsPage from './pages/BookingsPage';

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars" element={<CarsPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
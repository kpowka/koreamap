import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import HomePage from './components/HomePage';
import MapView from './components/MapView';
import AboutSection from './components/AboutSection';
import SuggestionForm from './components/SuggestionForm';
import AdminPanel from './components/AdminPanel';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />

        <main className="flex-1">
          <Routes>
            {/* Главная страница: HomePage + MapView вместе */}
            <Route
              path="/"
              element={
                <>
                  <HomePage />
                  <MapView />
                </>
              }
            />

            {/* О проекте */}
            <Route path="/about" element={<AboutSection />} />

            {/* Предложить место */}
            <Route path="/suggest" element={<SuggestionForm />} />

            {/* Админка */}
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;

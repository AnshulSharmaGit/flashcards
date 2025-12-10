import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import StudyPage from './pages/StudyPage';
import RedoPage from './pages/RedoPage';
import { type Category, type Mode } from './utils/constants';

/**
 * Main App component - Sets up routing for the application
 * Handles navigation between different pages (Home, Category Selection, Study, Redo)
 */
function App() {
  /**
   * Handle category selection (currently just a placeholder for future functionality)
   */
  const handleSelectCategory = (category: Category, mode: Mode) => {
    // TODO: Implement category selection logic if needed
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/select-category/:mode" element={<CategorySelectionPage onSelectCategory={handleSelectCategory} />} />
      <Route path="/study/:category" element={<StudyPage />} />
      <Route path="/redo" element={<RedoPage />} />
    </Routes>
  );
}

export default App;

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import StudyPage from './pages/StudyPage';
import RedoPage from './pages/RedoPage';

function App() {
  const handleSelectCategory = (category: "animals" | "food" | "verbs", mode: "study" | "quiz") => {
    console.log(`Selected category: ${category}, Mode: ${mode}`);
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

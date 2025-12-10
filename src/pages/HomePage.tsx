import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

/**
 * HomePage component - Main landing page with navigation options
 * Provides access to Study Mode, Quiz Mode, and Stats Page
 */
const HomePage: React.FC = () => {
  const navigate = useNavigate();

  /**
   * Navigate to category selection page for study mode
   */
  const handleStudyModeClick = () => {
    navigate(ROUTES.SELECT_CATEGORY('study'));
  };

  /**
   * Navigate to category selection page for quiz mode
   */
  const handleQuizModeClick = () => {
    navigate(ROUTES.SELECT_CATEGORY('quiz'));
  };

  /**
   * Handle stats page navigation (not yet implemented)
   */
  const handleStatsPageClick = () => {
    // TODO: Implement stats page navigation
  };

  return (
    <div>
      <h1>Welcome to Spanish Flashcards!</h1>
      <nav className="home-nav">
        <div className="nav-item">
          <button onClick={handleStudyModeClick}>
            Study Mode
          </button>
        </div>
        <div className="nav-item">
          <button onClick={handleQuizModeClick}>
            Quiz Mode
          </button>
        </div>
        <div className="nav-item">
          <button onClick={handleStatsPageClick}>
            Stats Page
          </button>
        </div>
      </nav>
    </div>
  );
};

export default HomePage;

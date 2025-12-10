import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Flashcard from '../components/Flashcard';
import { useIncorrectCards } from '../context/IncorrectCardsContext';
import { ROUTES } from '../utils/constants';
import { useCardNavigation } from '../hooks/useCardNavigation';
import NavigationButtons from '../components/NavigationButtons';

/**
 * RedoPage component - Allows users to redo flashcards they got wrong
 * Displays only the incorrect cards from the previous study session
 */
const RedoPage: React.FC = () => {
  const navigate = useNavigate();
  const { incorrectCards, resetIncorrectCards } = useIncorrectCards();

  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [sessionEnded, setSessionEnded] = useState(false);

  /**
   * Reset card index when incorrect cards list changes
   */
  useEffect(() => {
    setCurrentCardIndex(0);
    setSessionEnded(false);
  }, [incorrectCards]);

  /**
   * Handle marking answer (in redo mode, we don't track incorrect answers)
   */
  const handleMarkAnswer = (isCorrect: boolean) => {
    if (currentCardIndex < incorrectCards.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setSessionEnded(true);
    }
  };

  /**
   * Card navigation using custom hook
   */
  const {
    handleNext: handleNextCard,
    handlePrevious: handlePreviousCard,
    isNextDisabled,
    isPreviousDisabled,
  } = useCardNavigation(currentCardIndex, incorrectCards.length, setCurrentCardIndex);

  /**
   * Reset incorrect cards and navigate home
   */
  const handleResetRedo = () => {
    resetIncorrectCards();
    navigate(ROUTES.HOME);
  };

  if (incorrectCards.length === 0) {
    return (
      <div>
        <h1>No incorrect cards to redo!</h1>
        <NavigationButtons />
      </div>
    );
  }

  if (sessionEnded) {
    return (
      <div>
        <h1>Redo session complete!</h1>
        <button onClick={handleResetRedo} className="button-right">
          Reset Wrong Cards & Go Home
        </button>
        <NavigationButtons />
      </div>
    );
  }

  const currentCard = incorrectCards[currentCardIndex];

  return (
    <div>
      <h1>Redo Mode</h1>
      <Flashcard 
        spanish={currentCard.spanish} 
        english={currentCard.english} 
        onMarkAnswer={handleMarkAnswer} 
      />
      <p>Card {currentCardIndex + 1} of {incorrectCards.length}</p>
      <div className="flashcard-navigation">
        <button 
          onClick={handlePreviousCard} 
          disabled={isPreviousDisabled} 
          className="button-secondary"
          aria-label="Previous card"
        >
          Previous
        </button>
        <button 
          onClick={handleNextCard} 
          disabled={isNextDisabled} 
          className="button-secondary"
          aria-label="Next card"
        >
          Next
        </button>
      </div>
      <NavigationButtons className="flashcard-navigation" />
    </div>
  );
};

export default RedoPage;

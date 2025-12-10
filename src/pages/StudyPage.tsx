import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Flashcard from '../components/Flashcard';
import { flashcards } from '../data/flashcards';
import { useIncorrectCards } from '../context/IncorrectCardsContext';
import { type Category, ROUTES, capitalize } from '../utils/constants';
import { useCardNavigation } from '../hooks/useCardNavigation';
import NavigationButtons from '../components/NavigationButtons';

/**
 * StudyPage component - Displays flashcards for study mode
 * Allows users to flip cards, mark answers, and navigate through cards
 */
const StudyPage: React.FC = () => {
  const { category } = useParams<{ category: Category }>();
  const navigate = useNavigate();
  const { setIncorrectCards, resetIncorrectCards } = useIncorrectCards();

  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [sessionIncorrectCards, setSessionIncorrectCards] = useState<typeof flashcards>([]);
  const [sessionEnded, setSessionEnded] = useState(false);

  /**
   * Filter flashcards by selected category (memoized for performance)
   */
  const cardsToStudy = useMemo(() => {
    if (!category) return flashcards;
    return flashcards.filter(card => card.category === category);
  }, [category]);

  useEffect(() => {
    setCurrentCardIndex(0);
    setSessionIncorrectCards([]);
    setSessionEnded(false);
    resetIncorrectCards();
  }, [category, resetIncorrectCards]);

  /**
   * Handle marking answer as correct or incorrect
   * Updates incorrect cards list and moves to next card or ends session
   */
  const handleMarkAnswer = (isCorrect: boolean) => {
    let updatedIncorrectCards = sessionIncorrectCards;
    
    if (!isCorrect) {
      updatedIncorrectCards = [...sessionIncorrectCards, cardsToStudy[currentCardIndex]];
      setSessionIncorrectCards(updatedIncorrectCards);
    }

    if (currentCardIndex < cardsToStudy.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      // Session ended - save incorrect cards to context
      setIncorrectCards(updatedIncorrectCards);
      setSessionEnded(true);
    }
  };

  /**
   * Navigate to redo mode to study incorrect cards
   */
  const handleRedoWrongCards = () => {
    navigate(ROUTES.REDO);
  };

  /**
   * Card navigation using custom hook
   */
  const {
    handleNext: handleNextCard,
    handlePrevious: handlePreviousCard,
    isNextDisabled,
    isPreviousDisabled,
  } = useCardNavigation(currentCardIndex, cardsToStudy.length, setCurrentCardIndex);

  // Validate category parameter
  if (category && category !== 'animals' && category !== 'food' && category !== 'verbs') {
    return (
      <div>
        <h1>Invalid category</h1>
        <NavigationButtons />
      </div>
    );
  }

  if (cardsToStudy.length === 0) {
    return (
      <div>
        <h1>No cards to study in {category ? capitalize(category) : 'selected'} category.</h1>
        <NavigationButtons />
      </div>
    );
  }

  if (sessionEnded) {
    return (
      <div>
        <h1>Study session complete!</h1>
        <p>You got {sessionIncorrectCards.length} cards wrong.</p>
        {sessionIncorrectCards.length > 0 && (
          <button onClick={handleRedoWrongCards} className="button-right">Redo Wrong Cards</button>
        )}
        <NavigationButtons />
      </div>
    );
  }

  const currentCard = cardsToStudy[currentCardIndex];

  return (
    <div>
      <h1>Study Mode: {category ? capitalize(category) : "All Categories"}</h1>
      <Flashcard 
        spanish={currentCard.spanish} 
        english={currentCard.english} 
        onMarkAnswer={handleMarkAnswer} 
      />
      <p>Card {currentCardIndex + 1} of {cardsToStudy.length}</p>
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

export default StudyPage;

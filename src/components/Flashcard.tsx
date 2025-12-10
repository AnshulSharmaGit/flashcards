import React, { useState } from 'react';
import './Flashcard.css';

/**
 * Props for Flashcard component
 */
interface FlashcardProps {
  /** Spanish word/phrase to display on the front */
  spanish: string;
  /** English translation to display on the back */
  english: string;
  /** Callback when user marks the answer as correct or incorrect */
  onMarkAnswer: (isCorrect: boolean) => void;
}

/**
 * Flashcard component - Displays a flashcard with flip animation
 * Shows Spanish word by default, flips to show English translation
 * Provides buttons to mark answer as correct or incorrect
 */
const Flashcard: React.FC<FlashcardProps> = ({ spanish, english, onMarkAnswer }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  /**
   * Handle card flip on click
   */
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  /**
   * Handle marking answer and reset flip state
   */
  const handleAnswer = (isCorrect: boolean) => {
    onMarkAnswer(isCorrect);
    setIsFlipped(false); // Reset flip state for the next card
  };

  return (
    <div 
      className={`flashcard ${isFlipped ? 'flipped' : ''}`} 
      onClick={handleFlip}
      role="button"
      tabIndex={0}
      aria-label={isFlipped ? `English: ${english}` : `Spanish: ${spanish}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleFlip();
        }
      }}
    >
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <h2>{spanish}</h2>
        </div>
        <div className="flashcard-back">
          <h2>{english}</h2>
          {isFlipped && (
            <div className="flashcard-actions">
              <button 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  handleAnswer(true); 
                }} 
                className="button-right"
                aria-label="Mark as correct"
              >
                ✅ I got it right
              </button>
              <button 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  handleAnswer(false); 
                }} 
                className="button-wrong"
                aria-label="Mark as incorrect"
              >
                ❌ I got it wrong
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Flashcard;

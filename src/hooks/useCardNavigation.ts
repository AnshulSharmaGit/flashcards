import { useCallback } from 'react';

/**
 * Custom hook for card navigation logic
 * Provides reusable functions for navigating between flashcards
 */
export const useCardNavigation = (
  currentIndex: number,
  totalCards: number,
  setCurrentIndex: (index: number | ((prev: number) => number)) => void
) => {
  /**
   * Navigate to the next card if available
   */
  const handleNext = useCallback(() => {
    if (currentIndex < totalCards - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, totalCards, setCurrentIndex]);

  /**
   * Navigate to the previous card if available
   */
  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex, setCurrentIndex]);

  /**
   * Check if next button should be disabled
   */
  const isNextDisabled = currentIndex >= totalCards - 1;

  /**
   * Check if previous button should be disabled
   */
  const isPreviousDisabled = currentIndex === 0;

  return {
    handleNext,
    handlePrevious,
    isNextDisabled,
    isPreviousDisabled,
  };
};


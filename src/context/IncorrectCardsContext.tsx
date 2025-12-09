import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { flashcards } from '../data/flashcards';

type Flashcard = typeof flashcards[0];

interface IncorrectCardsContextType {
  incorrectCards: Flashcard[];
  setIncorrectCards: React.Dispatch<React.SetStateAction<Flashcard[]>>;
  resetIncorrectCards: () => void;
}

const IncorrectCardsContext = createContext<IncorrectCardsContextType | undefined>(undefined);

export const IncorrectCardsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [incorrectCards, setIncorrectCards] = useState<Flashcard[]>([]);

  const resetIncorrectCards = useCallback(() => {
    setIncorrectCards([]);
  }, []);

  return (
    <IncorrectCardsContext.Provider value={{ incorrectCards, setIncorrectCards, resetIncorrectCards }}>
      {children}
    </IncorrectCardsContext.Provider>
  );
};

export const useIncorrectCards = () => {
  const context = useContext(IncorrectCardsContext);
  if (!context) {
    throw new Error('useIncorrectCards must be used within an IncorrectCardsProvider');
  }
  return context;
};

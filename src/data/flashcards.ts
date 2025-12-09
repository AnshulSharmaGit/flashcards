interface QuizOption {
  type: "multiple-choice";
  options: string[];
}

interface Flashcard {
  category: "animals" | "food" | "verbs";
  spanish: string;
  english: string;
  quiz: QuizOption;
}

export const flashcards: Flashcard[] = [
  // Animals
  {
    category: "animals",
    spanish: "el gato",
    english: "the cat",
    quiz: {
      type: "multiple-choice",
      options: ["the dog", "the house", "the cat", "the bird"],
    },
  },
  {
    category: "animals",
    spanish: "el perro",
    english: "the dog",
    quiz: {
      type: "multiple-choice",
      options: ["the cat", "the bird", "the dog", "the fish"],
    },
  },
  {
    category: "animals",
    spanish: "el pájaro",
    english: "the bird",
    quiz: {
      type: "multiple-choice",
      options: ["the cat", "the bird", "the dog", "the fish"],
    },
  },
  // Food
  {
    category: "food",
    spanish: "la manzana",
    english: "the apple",
    quiz: {
      type: "multiple-choice",
      options: ["the banana", "the orange", "the apple", "the grape"],
    },
  },
  {
    category: "food",
    spanish: "el pan",
    english: "the bread",
    quiz: {
      type: "multiple-choice",
      options: ["the water", "the milk", "the bread", "the cheese"],
    },
  },
  {
    category: "food",
    spanish: "el agua",
    english: "the water",
    quiz: {
      type: "multiple-choice",
      options: ["the bread", "the wine", "the water", "the juice"],
    },
  },
  // Verbs
  {
    category: "verbs",
    spanish: "correr",
    english: "to run",
    quiz: {
      type: "multiple-choice",
      options: ["to walk", "to jump", "to run", "to sleep"],
    },
  },
  {
    category: "verbs",
    spanish: "comer",
    english: "to eat",
    quiz: {
      type: "multiple-choice",
      options: ["to drink", "to sleep", "to eat", "to sing"],
    },
  },
  {
    category: "verbs",
    spanish: "dormir",
    english: "to sleep",
    quiz: {
      type: "multiple-choice",
      options: ["to eat", "to drink", "to run", "to sleep"],
    },
  },
];

/**
 * Application-wide constants
 */

// Category types
export type Category = "animals" | "food" | "verbs";
export type Mode = "study" | "quiz";

// Available categories
export const CATEGORIES: Category[] = ["animals", "food", "verbs"];

// Route paths
export const ROUTES = {
  HOME: "/",
  SELECT_CATEGORY: (mode: Mode) => `/select-category/${mode}`,
  STUDY: (category: Category) => `/study/${category}`,
  REDO: "/redo",
} as const;

/**
 * Capitalizes the first letter of a string
 */
export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};


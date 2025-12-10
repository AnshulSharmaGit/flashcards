/**
 * Navigation utility functions
 */

import { Category } from './constants';

/**
 * Formats category name for display (capitalizes first letter)
 */
export const formatCategoryName = (category: Category): string => {
  return category.charAt(0).toUpperCase() + category.slice(1);
};


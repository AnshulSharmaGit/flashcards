import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CATEGORIES, ROUTES, type Category, type Mode } from '../utils/constants';
import { formatCategoryName } from '../utils/navigation';
import NavigationButtons from '../components/NavigationButtons';

interface CategorySelectionPageProps {
  /** Callback when a category is selected */
  onSelectCategory: (category: Category, mode: Mode) => void;
}

/**
 * CategorySelectionPage component - Allows user to select a category for study or quiz
 * Displays available categories and navigation options
 */
const CategorySelectionPage: React.FC<CategorySelectionPageProps> = ({ onSelectCategory }) => {
  const navigate = useNavigate();
  const { mode } = useParams<{ mode: Mode }>();

  /**
   * Handle category selection and navigate to study/quiz page
   */
  const handleCategoryClick = (category: Category) => {
    if (mode && (mode === 'study' || mode === 'quiz')) {
      onSelectCategory(category, mode);
      navigate(ROUTES.STUDY(category));
    }
  };

  // Validate mode parameter
  if (!mode || (mode !== 'study' && mode !== 'quiz')) {
    return (
      <div>
        <h1>Invalid mode</h1>
        <button onClick={() => navigate(ROUTES.HOME)} className="button-secondary">
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Select a Category to {mode === "study" ? "Study" : "Quiz"}</h1>
      <nav className="home-nav">
        {CATEGORIES.map((category) => (
          <div key={category} className="nav-item">
            <button onClick={() => handleCategoryClick(category)}>
              {formatCategoryName(category)}
            </button>
          </div>
        ))}
        <div className="nav-item">
          <NavigationButtons />
        </div>
      </nav>
    </div>
  );
};

export default CategorySelectionPage;

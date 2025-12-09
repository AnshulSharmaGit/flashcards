import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

interface CategorySelectionPageProps {
  onSelectCategory: (category: "animals" | "food" | "verbs", mode: "study" | "quiz") => void;
}

const CategorySelectionPage: React.FC<CategorySelectionPageProps> = ({ onSelectCategory }) => {
  const navigate = useNavigate();
  const { mode } = useParams<{ mode: "study" | "quiz" }>();

  const categories: ("animals" | "food" | "verbs")[] = ["animals", "food", "verbs"];

  const handleCategoryClick = (category: "animals" | "food" | "verbs") => {
    if (mode) {
      const targetPath = `/study/${category}`;
      onSelectCategory(category, mode);
      navigate(targetPath);
    }
  };

  return (
    <div>
      <h1>Select a Category to {mode === "study" ? "Study" : "Quiz"}</h1>
      <nav className="home-nav">
        {categories.map((category) => (
          <div key={category} className="nav-item">
            <button onClick={() => handleCategoryClick(category)}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          </div>
        ))}
        <div className="nav-item">
          <button onClick={() => { console.log('Back button clicked'); navigate(-1); }} className="button-secondary">Back</button>
        </div>
        <div className="nav-item">
          <button onClick={() => navigate('/')} className="button-secondary">Go Home</button>
        </div>
      </nav>
    </div>
  );
};

export default CategorySelectionPage;

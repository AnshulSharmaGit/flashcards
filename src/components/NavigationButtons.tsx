import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Props for NavigationButtons component
 */
interface NavigationButtonsProps {
  /** Handler for back navigation */
  onBack?: () => void;
  /** Handler for home navigation */
  onHome?: () => void;
  /** Additional CSS class for styling */
  className?: string;
}

/**
 * Reusable navigation buttons component (Back and Go Home)
 * Provides consistent navigation UI across pages
 */
const NavigationButtons: React.FC<NavigationButtonsProps> = ({ 
  onBack, 
  onHome,
  className = ""
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  const handleHome = () => {
    if (onHome) {
      onHome();
    } else {
      navigate('/');
    }
  };

  return (
    <div className={`navigation-buttons-container ${className}`}>
      <button onClick={handleBack} className="button-secondary">
        Back
      </button>
      <button onClick={handleHome} className="button-secondary">
        Go Home
      </button>
    </div>
  );
};

export default NavigationButtons;


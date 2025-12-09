import React from 'react';

const HomePage: React.FC = () => {
  return (
    <div>
      <h1>Welcome to Spanish Flashcards!</h1>
      <nav className="home-nav">
        <div className="nav-item">
          <button onClick={() => console.log('Navigate to Study Mode')}>
            Study Mode
          </button>
        </div>
        <div className="nav-item">
          <button onClick={() => console.log('Navigate to Quiz Mode')}>
            Quiz Mode
          </button>
        </div>
        <div className="nav-item">
          <button onClick={() => console.log('Navigate to Stats Page')}>
            Stats Page
          </button>
        </div>
      </nav>
    </div>
  );
};

export default HomePage;

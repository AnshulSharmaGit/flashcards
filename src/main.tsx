import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { IncorrectCardsProvider } from './context/IncorrectCardsContext.tsx';
import { BrowserRouter } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter basename="/">
        <IncorrectCardsProvider>
          <App />
        </IncorrectCardsProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
)

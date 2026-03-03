import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Импорт стилей Tailwind
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Если нужно измерять производительность, раскомментируйте:
// reportWebVitals(console.log);
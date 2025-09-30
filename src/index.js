import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';   // 👈 yeh import add karo
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>   {/* 👈 App ko Router ke andar wrap karo */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Optional performance report
reportWebVitals();

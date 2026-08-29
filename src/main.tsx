import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';

try {
  // If window.fetch is a getter-only property, we can override it using Object.defineProperty on the window prototype or directly.
  const originalFetch = window.fetch;
  Object.defineProperty(window, 'fetch', {
    get: function() { return originalFetch; },
    set: function(val) { console.warn("Prevented window.fetch override"); },
    configurable: true,
    enumerable: true
  });
} catch (e) {}

import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

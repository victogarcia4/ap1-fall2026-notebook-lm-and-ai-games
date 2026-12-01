import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {AccessibilityControls} from './components/AccessibilityControls';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AccessibilityControls><App /></AccessibilityControls>
  </StrictMode>,
);

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initCrazyGamesSDK, loadingStart, loadingStop } from './utils/crazygames';

const root = createRoot(document.getElementById('root')!);

// Render the app immediately — no waiting for SDK
root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Initialize CrazyGames SDK in the background (only relevant on CrazyGames portal)
loadingStart();
Promise.race([
  initCrazyGamesSDK(),
  new Promise<void>(resolve => setTimeout(resolve, 3000)),
])
  .catch(() => {})
  .finally(() => loadingStop());

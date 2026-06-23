import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initCrazyGamesSDK, loadingStart, loadingStop } from './utils/crazygames';

const rootEl = document.getElementById('root')!;
const root = createRoot(rootEl);

// Always render the app — even if something goes wrong with SDK init
function renderApp() {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

loadingStart();

async function bootstrap() {
  try {
    await Promise.race([
      initCrazyGamesSDK(),
      new Promise<void>(resolve => setTimeout(resolve, 3000)),
    ]);
  } catch {
    // SDK not available (e.g. Vercel, non-CrazyGames env) — proceed anyway
  } finally {
    loadingStop();
    renderApp();
  }
}

bootstrap().catch(() => {
  // Last-resort fallback: always render the app
  renderApp();
});

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initCrazyGamesSDK, loadingStart, loadingStop, isCrazyGames } from './utils/crazygames';

const root = createRoot(document.getElementById('root')!);

loadingStart();

async function bootstrap() {
  try {
    await Promise.race([
      initCrazyGamesSDK(),
      new Promise<void>(resolve => setTimeout(resolve, 3000)),
    ]);
  } catch {
    // Timeout - proceed anyway
  }

  loadingStop();

  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

bootstrap();

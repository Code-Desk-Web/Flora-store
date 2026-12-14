import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {syncProducts} from './lib/syncProducts';

syncProducts().finally(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});

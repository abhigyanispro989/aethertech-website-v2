import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { AetherCoreDashboard } from './components/AetherCoreDashboard';
import './index.css';

const isAetherCore = window.location.pathname.replace(/\\/$/, '') === '/admin/aethercore';
createRoot(document.getElementById('root')!).render(
  isAetherCore ? <AetherCoreDashboard /> : <App />
);

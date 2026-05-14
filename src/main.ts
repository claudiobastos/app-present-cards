import './styles/main.css';
import { initApp } from './app';

void import('virtual:pwa-register').then((m) => {
  m.registerSW({ immediate: true });
});

initApp();

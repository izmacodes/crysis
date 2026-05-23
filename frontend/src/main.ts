import './styles/base-layer.css';
import 'maplibre-gl/dist/maplibre-gl.css';
import { App } from './App';
import { installUtmInterceptor } from './utils/utm';

// Tracking & Utilities
installUtmInterceptor();

// Bootstrap GCID
document.addEventListener('DOMContentLoaded', () => {
  const appContainer = document.getElementById('app');
  if (appContainer) {
    const app = new App(appContainer);
    void app.init();
  } else {
    console.error('[GCID] Mount point #app not found');
  }
});

// Register Service Worker for PWA if needed
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => {
      console.warn('SW registration failed: ', err);
    });
  });
}

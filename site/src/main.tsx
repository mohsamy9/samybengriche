import {StrictMode} from 'react';
import {hydrateRoot} from 'react-dom/client';
import './styles/site.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './cobalt.css';
import App from './App';

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <App />
  </StrictMode>,
);

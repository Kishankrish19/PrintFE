import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import AppAdmin from './AppAdmin';
import { applyTheme, theme } from './themes/theme';
import './styles/variables.css';
import './styles/tokens.css';
import './styles/globals.css';

applyTheme(theme);

ReactDOM.createRoot(document.getElementById('admin-root') as HTMLElement).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter basename="/admin">
        <AppAdmin />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

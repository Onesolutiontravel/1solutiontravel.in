import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'sonner';
import './index.css';
import App from './App.jsx';
import { QueryProvider } from './lib/react-query/QueryProvider';

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <HelmetProvider>
    <QueryProvider>
      <BrowserRouter>
        <App />
        <Toaster position="top-right" richColors closeButton />
      </BrowserRouter>
    </QueryProvider>
  </HelmetProvider>
  // </StrictMode>,
);

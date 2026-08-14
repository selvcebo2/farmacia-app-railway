import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './styles/index.css';

// Configuración de React Hot Toast
const toastConfig = {
  position: 'top-right',
  duration: 4000,
  style: {
    background: '#2f7d5c',
    color: '#fff',
    padding: '16px',
    borderRadius: '8px',
    boxShadow: '0 10px 20px rgba(47, 125, 92, 0.15)',
  },
  success: {
    duration: 3000,
    iconTheme: {
      primary: '#2f7d5c',
      secondary: '#fff',
    },
  },
  error: {
    duration: 4000,
    iconTheme: {
      primary: '#c65b46',
      secondary: '#fff',
    },
  },
  loading: {
    duration: 2000,
    iconTheme: {
      primary: '#a9621f',
      secondary: '#fff',
    },
  },
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster 
        position={toastConfig.position}
        toastOptions={toastConfig}
      />
    </BrowserRouter>
  </React.StrictMode>
);
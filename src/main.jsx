import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { CartProvider } from './context/CartContext.jsx'; // استيراد الـ Provider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CartProvider> {/* تغليف App بـ CartProvider */}
      <App />
    </CartProvider>
  </React.StrictMode>,
);
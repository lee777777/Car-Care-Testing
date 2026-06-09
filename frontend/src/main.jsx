
import React from 'react';
import ReactDOM from 'react-dom/client';
import './css/index.css'
import App from './App.jsx'; // or your dashboard components
// 1. Import the TanStack Query pieces
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProductProvider } from './hooks/productContext'; 

// 2. Create a client instance outside of the component
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 3. Wrap EVERYTHING in the QueryClientProvider */}
    <QueryClientProvider client={queryClient}>
      <ProductProvider>
        <App />
      </ProductProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
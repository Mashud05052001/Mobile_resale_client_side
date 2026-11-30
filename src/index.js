import React from 'react';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import UserContext from './Context/UserContext';
import { ThemeProvider } from './Context/ThemeContext';
import { Toaster } from 'react-hot-toast';
const root = ReactDOM.createRoot(document.getElementById('root'));
const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false } },
})
root.render(
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <UserContext>
        <App />
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            className: '!bg-base-100 !text-base-content !rounded-2xl !shadow-lift !border !border-base-300',
          }}
        />
      </UserContext>
    </ThemeProvider>
  </QueryClientProvider>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

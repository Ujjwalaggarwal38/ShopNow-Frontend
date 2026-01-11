'use client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../redux/store';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import './globals.css';

export default function RootLayout({ children }) {
  
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <Navbar />
            <main className="min-h-screen bg-gray-50">
              {children}
            </main>
            <Toaster position="top-right" />
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}
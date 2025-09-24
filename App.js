// App.js
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext'; // AuthProvider'ı import et

export default function App() {
  return (
    // Uygulamayı AuthProvider ile sarmala
    <AuthProvider> 
      <AppNavigator />
    </AuthProvider>
  );
}
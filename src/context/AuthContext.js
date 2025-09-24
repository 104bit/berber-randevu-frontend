// src/context/AuthContext.js

import React, { createContext, useState } from 'react';
import apiClient from '../api/client';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Context'i oluştur
export const AuthContext = createContext();

// Provider Component'ini oluştur
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Giriş yapmış kullanıcı bilgisini tutacak
  const [isLoading, setIsLoading] = useState(false); // Yüklenme durumunu yönetmek için

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const response = await apiClient.post('/login', { email, password });
      if (response.data.user) {
        const userData = response.data.user;
        setUser(userData);
        // Kullanıcı bilgisini cihaz hafızasına kaydet
        await AsyncStorage.setItem('user', JSON.stringify(userData));
      }
      setIsLoading(false);
      return response; // Başarılı cevabı geri döndür
    } catch (e) {
      setIsLoading(false);
      throw e; // Hatayı fırlat ki LoginScreen yakalayabilsin
    }
  };

  const register = async (name, email, password) => {
    setIsLoading(true);
    try {
      const response = await apiClient.post('/register', { name, email, password });
      setIsLoading(false);
      return response;
    } catch (e) {
      setIsLoading(false);
      throw e;
    }
  };

  const logout = async () => {
    setUser(null);
    // Kullanıcı bilgisini cihaz hafızasından sil
    await AsyncStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser, // AppNavigator'ın kullanabilmesi için setUser'ı dışarıya açıyoruz
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
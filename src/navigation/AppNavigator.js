// src/navigation/AppNavigator.js
import React, { useContext, useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthContext } from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, ActivityIndicator } from 'react-native';

// Müşteri Ekranları
import HomeScreen from '../screens/HomeScreen';
import BookingScreen from '../screens/BookingScreen';
import MyAppointmentsScreen from '../screens/MyAppointmentsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// Berber Ekranları
import BarberLoginScreen from '../screens/BarberLoginScreen';
import BarberAdminPanelScreen from '../screens/BarberAdminPanelScreen';
import ManageServicesScreen from '../screens/ManageServicesScreen';
import ManageBarbersScreen from '../screens/ManageBarbersScreen';
import AddEditServiceScreen from '../screens/AddEditServiceScreen';
import AddEditBarberScreen from '../screens/AddEditBarberScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function CustomerTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Ana Sayfa" component={HomeScreen} />
      <Tab.Screen name="Randevularım" component={MyAppointmentsScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user, setUser } = useContext(AuthContext); // Hem user'ı hem setUser'ı alıyoruz
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser)); // setUser'ı burada kullanıyoruz
        }
      } catch (e) { 
        console.log('Hafızadan kullanıcı verisi alınırken hata:', e); 
      } finally { 
        setIsCheckingAuth(false); 
      }
    };
    checkAuthStatus();
  }, []);

  if (isCheckingAuth) {
    return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator size="large" /></View>;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen name="CustomerApp" component={CustomerTabs} options={{ headerShown: false }} />
            <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Randevu Oluştur' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Kayıt Ol' }} />
          </>
        )}
        
        <Stack.Screen name="BarberLogin" component={BarberLoginScreen} options={{ title: 'Berber Girişi' }} />
        <Stack.Screen name="BarberAdminPanel" component={BarberAdminPanelScreen} options={{ title: 'Yönetim Paneli' }} />
        <Stack.Screen name="ManageServices" component={ManageServicesScreen} options={{ title: 'Hizmetleri Yönet' }} />
        <Stack.Screen name="ManageBarbers" component={ManageBarbersScreen} options={{ title: 'Berberleri Yönet' }} />
        <Stack.Screen name="AddEditService" component={AddEditServiceScreen} options={{ title: 'Hizmet Ekle/Düzenle' }} />
        <Stack.Screen name="AddEditBarber" component={AddEditBarberScreen} options={{ title: 'Berber Ekle/Düzenle' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
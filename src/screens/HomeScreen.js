// src/screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import BarberCard from '../components/BarberCard';
import apiClient from '../api/client'; // API client'ımızı import ediyoruz

const HomeScreen = ({ navigation }) => {
  const [barbers, setBarbers] = useState([]); // Berber listesini tutacak state
  const [isLoading, setIsLoading] = useState(true); // Yüklenme durumunu tutacak state

  // Veri çekme fonksiyonu
  const fetchBarbers = async () => {
    try {
      setIsLoading(true); // Yüklenmeyi başlat
      const response = await apiClient.get('/barbers'); // Backend'deki /barbers endpoint'ine istek at
      setBarbers(response.data); // Gelen veriyi state'e ata
    } catch (error) {
      console.error("Berberler çekilirken hata oluştu:", error);
      Alert.alert("Hata", "Berber listesi yüklenirken bir sorun oluştu.");
    } finally {
      setIsLoading(false); // Yüklenmeyi bitir (başarılı ya da başarısız)
    }
  };

  // useEffect, bu component ekrana ilk çizildiğinde bir kez çalışır.
  useEffect(() => {
    fetchBarbers();
  }, []); // [] -> Bağımlılık dizisi boş olduğu için sadece bir kez çalışır.

  // Veri yüklenirken kullanıcıya bir animasyon gösterelim
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bir Berber Seçin</Text>
      <FlatList
        data={barbers} // Artık sahte veri yerine API'dan gelen 'barbers' state'ini kullanıyoruz
        renderItem={({ item }) => (
          <BarberCard 
            barber={item}
            onPress={() => navigation.navigate('Booking', { barberId: item.id, barberName: item.name })}
          />
        )}
        keyExtractor={item => item.id.toString()} // key her zaman string olmalı
        ListEmptyComponent={<Text style={styles.emptyText}>Gösterilecek berber bulunamadı.</Text>}
        // Listeyi aşağı çekerek yenileme özelliği (bonus)
        onRefresh={fetchBarbers}
        refreshing={isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 10,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: 'gray',
  }
});

export default HomeScreen;
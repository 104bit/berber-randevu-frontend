// src/screens/BarberAdminPanelScreen.js
import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert, Button } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import apiClient from '../api/client';

// Her bir randevu kartını gösterecek component
const AdminAppointmentCard = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.serviceText}>{item.servicename}</Text>
    <Text style={styles.detailText}>Müşteri: {item.customername}</Text>
    <Text style={styles.detailText}>Berber: {item.barbername}</Text>
    <Text style={styles.dateText}>
      {new Date(item.appointmentdate).toLocaleString('tr-TR', {
        dateStyle: 'long',
        timeStyle: 'short',
      })}
    </Text>
  </View>
);

const BarberAdminPanelScreen = ({ navigation }) => {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAllAppointments = useCallback(async () => {
    try {
      // Yenileme yaparken listeyi tekrar yükle
      setIsLoading(true); 
      const response = await apiClient.get('/appointments');
      setAppointments(response.data);
    } catch (error) {
      Alert.alert('Hata', 'Randevular yüklenirken bir sorun oluştu.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // useFocusEffect, ekran her odaklandığında içindeki fonksiyonu çalıştırır.
  useFocusEffect(
    useCallback(() => {
      fetchAllAppointments();
    }, [fetchAllAppointments])
  );

  // İlk yüklemede gösterilecek animasyon
  if (isLoading && appointments.length === 0) {
    return <View style={styles.loadingContainer}><ActivityIndicator size="large" /></View>;
  }

  return (
    <View style={styles.container}>
      {/* YÖNETİM BUTONLARI */}
      <View style={styles.managementButtons}>
        <Button 
          title="Berberleri Yönet" 
          onPress={() => navigation.navigate('ManageBarbers')} 
        />
        <Button 
          title="Hizmetleri Yönet" 
          onPress={() => navigation.navigate('ManageServices')} 
        />
      </View>

      <FlatList
        data={appointments}
        renderItem={({ item }) => <AdminAppointmentCard item={item} />}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={<Text style={styles.title}>Tüm Randevular</Text>}
        ListEmptyComponent={<Text style={styles.emptyText}>Henüz hiç randevu alınmamış.</Text>}
        onRefresh={fetchAllAppointments} // Listeyi aşağı çekerek yenileme
        refreshing={isLoading} // Yenileme animasyonunu kontrol et
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  managementButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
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
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#007BFF',
  },
  serviceText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    textAlign: 'right',
  },
});

export default BarberAdminPanelScreen;
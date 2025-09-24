// src/screens/MyAppointmentsScreen.js
import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, ActivityIndicator, Button, TouchableOpacity } from 'react-native';
import { useIsFocused } from '@react-navigation/native'; // Bu hook'u import ediyoruz
import { AuthContext } from '../context/AuthContext';
import apiClient from '../api/client';
// AppointmentCard component'ini kullanmaya devam edeceğiz ama biraz güncelleyeceğiz.
// Şimdilik import'u yorum satırı yapalım veya dosyayı güncelleyelim.
// import AppointmentCard from '../components/AppointmentCard';

// AppointmentCard'ın yeni hali (Silme butonu eklendi)
const AppointmentCard = ({ appointment, onCancel }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.serviceText}>{appointment.servicename}</Text>
        <TouchableOpacity onPress={onCancel} style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>İptal Et</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.barberText}>Berber: {appointment.barbername}</Text>
      <Text style={styles.dateText}>
        Tarih: {new Date(appointment.appointmentdate).toLocaleString('tr-TR')}
      </Text>
    </View>
  );
};


const MyAppointmentsScreen = () => {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const isFocused = useIsFocused(); // Ekranın odakta olup olmadığını takip et

  const fetchAppointments = useCallback(async () => {
    if (!user) return; // Kullanıcı yoksa işlem yapma
    
    setIsLoading(true);
    try {
      const response = await apiClient.get(`/users/${user.id}/appointments`);
      setAppointments(response.data);
    } catch (error) {
      Alert.alert("Hata", "Randevularınız yüklenirken bir sorun oluştu.");
    } finally {
      setIsLoading(false);
    }
  }, [user]); // user değiştiğinde bu fonksiyon yeniden oluşturulur

  useEffect(() => {
    if (isFocused) {
      fetchAppointments();
    }
  }, [isFocused, fetchAppointments]); // Ekran her odaklandığında fetchAppointments'i çalıştır

  const handleCancelAppointment = (appointmentId) => {
    Alert.alert(
      "Randevuyu İptal Et",
      "Bu randevuyu iptal etmek istediğinizden emin misiniz?",
      [
        { text: "Vazgeç", style: "cancel" },
        { 
          text: "Evet, İptal Et", 
          onPress: async () => {
            try {
              await apiClient.delete(`/appointments/${appointmentId}`);
              Alert.alert("Başarılı", "Randevunuz iptal edildi.");
              // Listeyi anında güncellemek için verileri yeniden çek
              fetchAppointments(); 
            } catch (error) {
              Alert.alert("Hata", "Randevu iptal edilirken bir sorun oluştu.");
            }
          },
          style: "destructive"
        }
      ]
    );
  };

  if (isLoading) {
    return <View style={styles.loadingContainer}><ActivityIndicator size="large" color="#0000ff" /></View>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Randevularınız</Text>
      <FlatList
        data={appointments}
        renderItem={({ item }) => (
            <AppointmentCard 
                appointment={item}
                onCancel={() => handleCancelAppointment(item.id)}
            />
        )}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text style={styles.emptyText}>Aktif randevunuz bulunmamaktadır.</Text>}
        onRefresh={fetchAppointments}
        refreshing={isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20, paddingHorizontal: 10, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: 'gray' },
  // Card stilleri güncellendi
  card: { backgroundColor: 'white', padding: 20, borderRadius: 10, marginBottom: 15, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.22, shadowRadius: 2.22, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  serviceText: { fontSize: 18, fontWeight: 'bold' },
  barberText: { fontSize: 16, color: '#333', marginBottom: 10 },
  dateText: { fontSize: 14, color: '#666' },
  cancelButton: { backgroundColor: '#FFDDDD', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5 },
  cancelButtonText: { color: 'red', fontWeight: 'bold' },
});

export default MyAppointmentsScreen;
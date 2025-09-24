// src/screens/BookingScreen.js
import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, Button, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Calendar } from 'react-native-calendars'; // Yeni takvim kütüphanesi
import DateTimePicker from '@react-native-community/datetimepicker';
import apiClient from '../api/client';
import { AuthContext } from '../context/AuthContext';

const BookingScreen = ({ route, navigation }) => {
  const { barberId, barberName } = route.params;
  const { user } = useContext(AuthContext);

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(''); // Takvimden seçilen gün
  const [time, setTime] = useState(new Date()); // Sadece saat için
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await apiClient.get('/services');
        setServices(response.data);
      } catch (error) { Alert.alert("Hata", "Hizmetler yüklenemedi."); } 
      finally { setIsLoading(false); }
    };
    fetchServices();
  }, []);

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false); // Zaman seçiciyi her zaman kapat
    if (selectedTime) {
      setTime(selectedTime);
    }
  };

  const handleConfirmBooking = async () => {
    // ... (Bu fonksiyonun içi aynı, sadece tarih birleştirmesi değişecek)
    setIsLoading(true);
    const finalDateTime = new Date(selectedDate);
    finalDateTime.setHours(time.getHours());
    finalDateTime.setMinutes(time.getMinutes());

    const appointmentData = {
      userId: user.id,
      barberId: barberId,
      serviceId: selectedService.id,
      appointmentDate: finalDateTime.toISOString(),
    };
    try {
      await apiClient.post('/appointments', appointmentData);
      Alert.alert('Başarılı', 'Randevunuz başarıyla oluşturuldu!', [
        { text: 'Tamam', onPress: () => navigation.navigate('MyAppointments') }
      ]);
    } catch (error) { Alert.alert("Hata", "Randevu oluşturulamadı."); } 
    finally { setIsLoading(false); }
  };

  if (isLoading && services.length === 0) {
    return <View style={styles.loadingContainer}><ActivityIndicator size="large" /></View>;
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>Berber: {barberName}</Text>

      {/* --- Adım 1: Hizmet Seçimi --- */}
      <View style={styles.stepContainer}>
        <Text style={styles.stepTitle}>1. Adım: Hizmet Seçin</Text>
        {services.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={[styles.card, selectedService?.id === service.id && styles.selectedCard]}
            onPress={() => setSelectedService(service)}
          >
            <Text style={styles.cardTitle}>{service.name}</Text>
            <Text style={styles.cardSubtitle}>{service.price} TL - {service.duration_minutes} dakika</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* --- Adım 2: Tarih Seçimi (Takvim) --- */}
      {selectedService && (
        <View style={styles.stepContainer}>
          <Text style={styles.stepTitle}>2. Adım: Randevu Günü Seçin</Text>
          <Calendar
            onDayPress={(day) => setSelectedDate(day.dateString)}
            markedDates={{
              [selectedDate]: { selected: true, selectedColor: '#007BFF' }
            }}
            minDate={new Date().toISOString().split('T')[0]} // Bugünden öncesini pasif yap
            theme={{
                todayTextColor: '#007BFF',
                arrowColor: '#007BFF',
            }}
          />
        </View>
      )}

      {/* --- Adım 3: Saat Seçimi --- */}
      {selectedDate && (
        <View style={styles.stepContainer}>
          <Text style={styles.stepTitle}>3. Adım: Randevu Saati Seçin</Text>
          <TouchableOpacity onPress={() => setShowTimePicker(true)} style={styles.timeButton}>
            <Text style={styles.timeButtonText}>
              {time.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </TouchableOpacity>
          {showTimePicker && (
            <DateTimePicker
              value={time}
              mode="time"
              is24Hour={true}
              display="spinner"
              onChange={onTimeChange}
            />
          )}
        </View>
      )}

      {/* --- Adım 4: Onay --- */}
      <View style={styles.buttonContainer}>
        <Button
          title="Randevuyu Onayla"
          onPress={handleConfirmBooking}
          disabled={!selectedService || !selectedDate || isLoading}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', padding: 20, backgroundColor: '#fff' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  stepContainer: { padding: 20, backgroundColor: '#fff', marginTop: 10 },
  stepTitle: { fontSize: 18, fontWeight: '600', marginBottom: 15 },
  card: { padding: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 10 },
  selectedCard: { borderColor: '#007BFF', borderWidth: 2, backgroundColor: '#e7f3ff' },
  cardTitle: { fontSize: 16, fontWeight: 'bold' },
  cardSubtitle: { fontSize: 14, color: 'gray', marginTop: 5 },
  timeButton: {
    padding: 15,
    backgroundColor: '#007BFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  timeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonContainer: {
    padding: 20,
    marginTop: 10,
  }
});

export default BookingScreen;
// src/components/AppointmentCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AppointmentCard = ({ appointment }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.serviceText}>{appointment.serviceName}</Text>
      <Text style={styles.barberText}>Berber: {appointment.barberName}</Text>
      <Text style={styles.dateText}>
        Tarih: {new Date(appointment.date).toLocaleString('tr-TR')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
    card: {
      backgroundColor: 'white',
      padding: 20,
      borderRadius: 10,
      marginBottom: 15,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.22,
      shadowRadius: 2.22,
      elevation: 3,
    },
    serviceText: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 5,
    },
    barberText: {
      fontSize: 16,
      color: '#333',
      marginBottom: 10,
    },
    dateText: {
      fontSize: 14,
      color: '#666',
    },
});

export default AppointmentCard;
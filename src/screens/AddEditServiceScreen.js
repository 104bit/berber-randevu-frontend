// src/screens/AddEditServiceScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import apiClient from '../api/client';

const AddEditServiceScreen = ({ navigation, route }) => {
  // Düzenleme modunda, bir önceki ekrandan gelen hizmet bilgisini al
  const serviceToEdit = route.params?.service;

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Ekran ilk açıldığında, eğer düzenleme modundaysak, form alanlarını doldur
  useEffect(() => {
    if (serviceToEdit) {
      setName(serviceToEdit.name);
      setPrice(serviceToEdit.price.toString());
      setDuration(serviceToEdit.duration_minutes.toString());
    }
  }, [serviceToEdit]);

  const handleSave = async () => {
    if (!name || !price || !duration) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun.');
      return;
    }

    setIsLoading(true);
    const serviceData = {
      name,
      price: parseFloat(price),
      duration_minutes: parseInt(duration),
    };

    try {
      if (serviceToEdit) {
        // DÜZENLEME MODU: PUT isteği at
        await apiClient.put(`/services/${serviceToEdit.id}`, serviceData);
        Alert.alert('Başarılı', 'Hizmet güncellendi.');
      } else {
        // EKLEME MODU: POST isteği at
        await apiClient.post('/services', serviceData);
        Alert.alert('Başarılı', 'Yeni hizmet eklendi.');
      }
      navigation.goBack(); // Bir önceki ekrana geri dön
    } catch (error) {
      Alert.alert('Hata', 'İşlem sırasında bir sorun oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{serviceToEdit ? 'Hizmeti Düzenle' : 'Yeni Hizmet Ekle'}</Text>
      <TextInput placeholder="Hizmet Adı" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Fiyat (örn: 150)" value={price} onChangeText={setPrice} style={styles.input} keyboardType="numeric" />
      <TextInput placeholder="Süre (dakika olarak)" value={duration} onChangeText={setDuration} style={styles.input} keyboardType="numeric" />
      <Button 
        title={isLoading ? "Kaydediliyor..." : "Kaydet"} 
        onPress={handleSave} 
        disabled={isLoading} 
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { height: 50, borderColor: '#ced4da', borderWidth: 1, borderRadius: 8, marginBottom: 15, paddingHorizontal: 15, backgroundColor: '#fff' },
});

export default AddEditServiceScreen;
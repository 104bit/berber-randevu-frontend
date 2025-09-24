// src/screens/AddEditBarberScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, Keyboard, TouchableWithoutFeedback } from 'react-native';
import apiClient from '../api/client';

const AddEditBarberScreen = ({ navigation, route }) => {
  // Düzenleme modunda, bir önceki ekrandan (ManageBarbersScreen) gelen berber bilgisini al
  const barberToEdit = route.params?.barber;

  const [name, setName] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Ekran ilk açıldığında, eğer düzenleme modundaysak, form alanlarını dolu getir
  useEffect(() => {
    if (barberToEdit) {
      navigation.setOptions({ title: 'Berberi Düzenle' }); // Sayfa başlığını değiştir
      setName(barberToEdit.name);
      setPhotoUrl(barberToEdit.photo_url || ''); // photo_url null ise boş string ata
    } else {
      navigation.setOptions({ title: 'Yeni Berber Ekle' }); // Sayfa başlığını ayarla
    }
  }, [navigation, barberToEdit]);

  // "Kaydet" butonuna basıldığında çalışacak fonksiyon
  const handleSave = async () => {
    if (!name) {
      Alert.alert('Hata', 'Berber adı zorunludur.');
      return;
    }

    setIsLoading(true);
    const barberData = {
      name,
      photo_url: photoUrl,
    };

    try {
      if (barberToEdit) {
        // DÜZENLEME MODU: PUT isteği at
        // Not: Henüz backend'de PUT /barbers/:id endpoint'i yazmadık. Bu bir sonraki adım olabilir.
        // Şimdilik sadece ekleme işlevine odaklanalım.
        // await apiClient.put(`/barbers/${barberToEdit.id}`, barberData);
        // Alert.alert('Başarılı', 'Berber güncellendi.');
        Alert.alert('Bilgi', 'Düzenleme özelliği henüz aktif değil.');
      } else {
        // EKLEME MODU: POST isteği at
        await apiClient.post('/barbers', barberData);
        Alert.alert('Başarılı', 'Yeni berber eklendi.');
      }
      navigation.goBack(); // İşlem bittiğinde bir önceki ekrana (ManageBarbersScreen) geri dön
    } catch (error) {
      console.error("Berber kaydedilirken hata:", error.response?.data || error.message);
      Alert.alert('Hata', 'İşlem sırasında bir sorun oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>{barberToEdit ? 'Berber Bilgilerini Düzenle' : 'Yeni Berber Bilgilerini Girin'}</Text>
        
        <TextInput 
          placeholder="Berber Adı Soyadı" 
          value={name} 
          onChangeText={setName} 
          style={styles.input} 
        />
        <TextInput 
          placeholder="Fotoğraf URL'si (Opsiyonel)" 
          value={photoUrl} 
          onChangeText={setPhotoUrl} 
          style={styles.input} 
        />
        
        <View style={styles.buttonContainer}>
          <Button 
            title={isLoading ? "Kaydediliyor..." : "Kaydet"} 
            onPress={handleSave} 
            disabled={isLoading} 
          />
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#f8f9fa' 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 25, 
    textAlign: 'center',
    color: '#343a40'
  },
  input: { 
    height: 50, 
    borderColor: '#ced4da', 
    borderWidth: 1, 
    borderRadius: 8, 
    marginBottom: 15, 
    paddingHorizontal: 15, 
    backgroundColor: '#fff',
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 10,
  }
});

export default AddEditBarberScreen;
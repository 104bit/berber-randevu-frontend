// src/screens/ManageBarbersScreen.js
import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Button, Alert, TextInput, TouchableOpacity, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import apiClient from '../api/client';

const ManageBarbersScreen = () => {
  const [barbers, setBarbers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Yeni berber ekleme form state'leri
  const [name, setName] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  const fetchBarbers = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/barbers');
      setBarbers(response.data);
    } catch (error) { Alert.alert('Hata', 'Berberler yüklenemedi.'); } 
    finally { setIsLoading(false); }
  }, []);

  useFocusEffect(fetchBarbers);

  const handleAddBarber = async () => {
    if (!name) {
      Alert.alert('Hata', 'Berber adı zorunludur.');
      return;
    }
    try {
      setIsLoading(true);
      await apiClient.post('/barbers', { name, photo_url: photoUrl });
      Alert.alert('Başarılı', 'Yeni berber eklendi.');
      setName(''); setPhotoUrl('');
      Keyboard.dismiss();
      fetchBarbers();
    } catch (error) { Alert.alert('Hata', 'Berber eklenemedi.'); } 
    finally { setIsLoading(false); }
  };

  const handleDeleteBarber = (id) => {
    Alert.alert('Emin misiniz?', 'Bu berber ve tüm randevuları silinecek.', [
      { text: 'Vazgeç' },
      { text: 'Sil', style: 'destructive', onPress: async () => {
        try {
          await apiClient.delete(`/barbers/${id}`);
          Alert.alert('Başarılı', 'Berber silindi.');
          fetchBarbers();
        } catch (error) { Alert.alert('Hata', 'Berber silinemedi.'); }
      }}
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemName}>{item.name}</Text>
      <TouchableOpacity onPress={() => handleDeleteBarber(item.id)} style={styles.deleteButton}>
          <Text style={styles.deleteText}>SİL</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Yeni Berber Ekle</Text>
            <TextInput placeholder="Berber Adı Soyadı" value={name} onChangeText={setName} style={styles.input} />
            <TextInput placeholder="Fotoğraf URL'si (Opsiyonel)" value={photoUrl} onChangeText={setPhotoUrl} style={styles.input} />
            <Button title={isLoading ? "Ekleniyor..." : "Yeni Berber Ekle"} onPress={handleAddBarber} disabled={isLoading} />
        </View>

        <FlatList
          data={barbers}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          refreshing={isLoading}
          onRefresh={fetchBarbers}
          ListHeaderComponent={<Text style={styles.listTitle}>Mevcut Berberler</Text>}
          ListEmptyComponent={<Text style={styles.emptyText}>Henüz hiç berber eklenmemiş.</Text>}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  formContainer: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#dee2e6' },
  formTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  input: { height: 45, borderColor: '#ced4da', borderWidth: 1, borderRadius: 8, marginBottom: 10, paddingHorizontal: 10 },
  listTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10, textAlign: 'center' },
  itemContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee', marginHorizontal: 10, borderRadius: 5, marginBottom: 5 },
  itemName: { fontSize: 16, fontWeight: '600' },
  deleteButton: { padding: 10 },
  deleteText: { color: 'red', fontWeight: 'bold' },
  emptyText: { textAlign: 'center', marginTop: 20, color: 'gray' },
});

export default ManageBarbersScreen;
// src/screens/ManageServicesScreen.js
import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Alert, 
  TouchableOpacity, 
  Button,
  ActivityIndicator
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import apiClient from '../api/client';

const ManageServicesScreen = ({ navigation }) => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mevcut hizmetleri backend'den çeken fonksiyon
  const fetchServices = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/services');
      setServices(response.data);
    } catch (error) { 
      console.error("Hizmetler yüklenemedi:", error);
      Alert.alert('Hata', 'Hizmetler yüklenemedi.'); 
    } 
    finally { setIsLoading(false); }
  }, []);

  // Ekran her odaklandığında hizmet listesini yenile
  useFocusEffect(fetchServices);

  // Bir hizmeti silme fonksiyonu
  const handleDeleteService = (id) => {
    Alert.alert(
      'Hizmeti Sil', 
      'Bu hizmet ve ilgili tüm randevular kalıcı olarak silinecektir. Emin misiniz?', 
      [
        { text: 'Vazgeç', style: 'cancel' },
        { 
          text: 'Sil', 
          style: 'destructive',
          onPress: async () => {
            try {
              await apiClient.delete(`/services/${id}`);
              Alert.alert('Başarılı', 'Hizmet silindi.');
              fetchServices(); // Listeyi anında yenile
            } catch (error) {
              console.error("Hizmet silinemedi:", error);
              Alert.alert('Hata', 'Hizmet silinemedi.');
            }
          }
        }
    ]);
  };

  // FlatList'te her bir hizmetin nasıl görüneceğini belirleyen component
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemTextContainer}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDetails}>{item.price} TL - {item.duration_minutes} dk</Text>
      </View>
      <View style={styles.buttonsContainer}>
        {/* Düzenle butonuna tıklandığında AddEditServiceScreen'e yönlendirir ve 'service' parametresini gönderir */}
        <TouchableOpacity 
          onPress={() => navigation.navigate('AddEditService', { service: item })} 
          style={styles.editButton}
        >
            <Text style={styles.buttonText}>Düzenle</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDeleteService(item.id)} style={styles.deleteButton}>
            <Text style={[styles.buttonText, { color: '#dc3545' }]}>Sil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Veri yüklenirken gösterilecek ekran
  if (isLoading) {
    return <View style={styles.loadingContainer}><ActivityIndicator size="large" /></View>;
  }

  return (
    <View style={styles.container}>
      {/* Ekranın üst kısmındaki başlık ve "Yeni Ekle" butonu */}
      <View style={styles.header}>
        <Text style={styles.listTitle}>Mevcut Hizmetler</Text>
        <Button 
          title="Yeni Hizmet Ekle" 
          // AddEditServiceScreen'e parametre göndermeden gidersek "Ekleme" modunda açılır
          onPress={() => navigation.navigate('AddEditService')} 
        />
      </View>

      <FlatList
        data={services}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        refreshing={isLoading}
        onRefresh={fetchServices}
        ListEmptyComponent={<Text style={styles.emptyText}>Henüz hiç hizmet eklenmemiş.</Text>}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa' 
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  header: { 
    padding: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee', 
    backgroundColor: '#fff',
    alignItems: 'center'
  },
  listTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 10 
  },
  itemContainer: { 
    padding: 15, 
    backgroundColor: '#fff', 
    borderBottomWidth: 1, 
    borderBottomColor: '#f1f1f1',
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 8,
  },
  itemTextContainer: { 
    marginBottom: 10 
  },
  itemName: { 
    fontSize: 18, 
    fontWeight: '600' 
  },
  itemDetails: { 
    fontSize: 14, 
    color: '#6c757d',
    marginTop: 4,
  },
  buttonsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  editButton: { 
    marginRight: 15, 
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#E0EFFF', 
    borderRadius: 5 
  },
  deleteButton: { 
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#FFE0E0', 
    borderRadius: 5 
  },
  buttonText: { 
    color: '#007BFF', 
    fontWeight: 'bold' 
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: 'gray'
  }
});

export default ManageServicesScreen;
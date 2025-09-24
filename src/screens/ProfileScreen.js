// src/screens/ProfileScreen.js
import React, { useContext } from 'react'; // useContext'i import et
import { View, Text, StyleSheet, Button } from 'react-native';
import { AuthContext } from '../context/AuthContext'; // AuthContext'i import et

const ProfileScreen = () => {
  // AuthContext'ten ihtiyacımız olanları alalım
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    // Sadece context'teki logout fonksiyonunu çağırmamız yeterli.
    // Navigasyon otomatik olarak gerçekleşecek.
    logout(); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profilim</Text>
      
      {/* user bilgisi artık context'ten geldiği için dinamik olarak gösterebiliriz */}
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Ad Soyad:</Text>
        <Text style={styles.info}>{user ? user.name : 'Yükleniyor...'}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>E-posta:</Text>
        <Text style={styles.info}>{user ? user.email : 'Yükleniyor...'}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Çıkış Yap"
          color="red"
          onPress={handleLogout}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  infoContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    width: 100,
  },
  info: {
    fontSize: 16,
  },
  buttonContainer: {
      marginTop: 40,
  }
});

export default ProfileScreen;
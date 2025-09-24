// src/screens/BarberLoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

// BERBERLERİN GİRECEĞİ GİZLİ ŞİFRE
const ADMIN_PASSWORD = 'supergizlisifre123';

const BarberLoginScreen = ({ navigation }) => {
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      // Şifre doğruysa, Yönetim Paneli'ne yönlendir
      Alert.alert('Başarılı', 'Yönetim paneline yönlendiriliyorsunuz.');
      navigation.replace('BarberAdminPanel'); // replace, geri tuşuyla bu ekrana dönülmesini engeller
    } else {
      // Şifre yanlışsa hata ver
      Alert.alert('Hata', 'Girilen şifre yanlış.');
      setPassword(''); // Şifre alanını temizle
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>İşletme Girişi</Text>
      <TextInput
        style={styles.input}
        placeholder="Yönetici Şifresi"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Giriş Yap" onPress={handleLogin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
  },
});

export default BarberLoginScreen;
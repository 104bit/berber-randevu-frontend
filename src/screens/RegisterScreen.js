// src/screens/RegisterScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, TouchableOpacity, Alert } from 'react-native';
import apiClient from '../api/client'; // API client'ımızı import ettik

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // Yüklenme durumunu tutmak için

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun.');
      return;
    }
    setLoading(true); // Butona basıldığında yükleniyor durumunu başlat
    
    try {
      const response = await apiClient.post('/register', {
        name,
        email,
        password,
      });

      console.log(response.data); // Backend'den gelen cevabı konsolda gör
      Alert.alert('Başarılı', response.data.message);
      navigation.navigate('Login'); // Başarılı olursa Login ekranına yönlendir

    } catch (error) {
      console.error(error.response?.data || error.message);
      const errorMessage = error.response?.data?.message || 'Bir hata oluştu. Lütfen tekrar deneyin.';
      Alert.alert('Kayıt Başarısız', errorMessage);
    } finally {
      setLoading(false); // İşlem bitince (başarılı ya da başarısız) yükleniyor durumunu bitir
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hesap Oluşturun</Text>
      
      <TextInput style={styles.input} placeholder="Adınız Soyadınız" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="E-posta Adresiniz" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Şifreniz" value={password} onChangeText={setPassword} secureTextEntry />

      <Button title={loading ? "Kaydediliyor..." : "Kayıt Ol"} onPress={handleRegister} disabled={loading} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')} disabled={loading}>
        <Text style={styles.linkText}>Zaten bir hesabınız var mı? Giriş Yapın</Text>
      </TouchableOpacity>
    </View>
  );
};

// Stiller aynı kalabilir
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  input: { height: 50, borderColor: '#ccc', borderWidth: 1, borderRadius: 8, marginBottom: 15, paddingHorizontal: 15, fontSize: 16 },
  linkText: { color: '#007BFF', textAlign: 'center', marginTop: 20 },
});

export default RegisterScreen;
// src/screens/LoginScreen.js
import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TextInput, Button, TouchableOpacity, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Hata', 'Lütfen e-posta ve şifrenizi girin.');
      return;
    }
    try {
      await login(email, password);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Bir hata oluştu.';
      Alert.alert('Giriş Başarısız', errorMessage);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hoş Geldiniz!</Text>
      
      <TextInput style={styles.input} placeholder="E-posta Adresiniz" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Şifreniz" value={password} onChangeText={setPassword} secureTextEntry />

      <Button title={isLoading ? "Giriş Yapılıyor..." : "Giriş Yap"} onPress={handleLogin} disabled={isLoading} />

      <TouchableOpacity onPress={() => navigation.navigate('Register')} disabled={isLoading}>
        <Text style={styles.linkText}>Hesabınız yok mu? Kayıt Olun</Text>
      </TouchableOpacity>
      
      {/* YENİ EKLENEN LİNK */}
      <TouchableOpacity 
        style={{ marginTop: 30 }}
        onPress={() => navigation.navigate('BarberLogin')}
      >
        <Text style={{ textAlign: 'center', color: 'gray' }}>İşletme Girişi</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  input: { height: 50, borderColor: '#ccc', borderWidth: 1, borderRadius: 8, marginBottom: 15, paddingHorizontal: 15, fontSize: 16 },
  linkText: { color: '#007BFF', textAlign: 'center', marginTop: 20 },
});

export default LoginScreen;
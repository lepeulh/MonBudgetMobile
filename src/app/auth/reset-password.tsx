import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { supabase } from '../../lib/supabase';

export default function ResetPasswordScreen() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasSession, setHasSession] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      setHasSession(!error && Boolean(data.session));
    });
  }, []);

  async function savePassword() {
    if (password.length < 6) {
      Alert.alert('Mot de passe trop court', 'Choisis un mot de passe d’au moins 6 caractères.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Vérification', 'Les deux mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      Alert.alert('Impossible de modifier le mot de passe', error.message);
      return;
    }

    Alert.alert('Mot de passe modifié', 'Tu peux maintenant te connecter avec ton nouveau mot de passe.');
    router.replace('/');
  }

  if (hasSession === null) {
    return <View style={styles.container}><ActivityIndicator color="#c08a2d" /></View>;
  }

  if (!hasSession) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Lien invalide ou expiré</Text>
        <Text style={styles.description}>Demande un nouveau lien depuis l’écran de connexion.</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.replace('/auth/login')}>
          <Text style={styles.buttonText}>Retour à la connexion</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nouveau mot de passe</Text>
      <Text style={styles.description}>Choisis un nouveau mot de passe pour ton compte.</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Nouveau mot de passe"
        placeholderTextColor="#8a93a3"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
      />
      <TextInput
        style={styles.input}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Confirmer le mot de passe"
        placeholderTextColor="#8a93a3"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
      />
      <TouchableOpacity style={styles.button} onPress={savePassword} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Enregistrer le nouveau mot de passe</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16, backgroundColor: '#0f1115' },
  title: { color: '#e8edf4', fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  description: { color: '#8a93a3', fontSize: 14, textAlign: 'center', marginBottom: 8 },
  input: { backgroundColor: '#171a21', borderWidth: 1, borderColor: '#262b36', borderRadius: 8, padding: 15, color: '#e8edf4', fontSize: 16 },
  button: { backgroundColor: '#c08a2d', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: 'bold', textAlign: 'center' },
});

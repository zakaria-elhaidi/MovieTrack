import React, { useState } from 'react';
import {
  Text, TextInput, TouchableOpacity, ActivityIndicator,
  KeyboardAvoidingView, Platform, StyleSheet,
} from 'react-native';
import { login, register, getErrorKey } from '../../services/authService';
import { validateAuth } from '../../utils/validators';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

// Formulaire partagé par la connexion et l'inscription
export function AuthForm({ isRegister, onSwitch }) {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const invalid = validateAuth(email, password, isRegister ? confirm : undefined);
    if (invalid) return setError(invalid);
    setError(null);
    setLoading(true);
    try {
      await (isRegister ? register : login)(email, password);
      // RootNavigator change d'écran grâce à onAuthChange
    } catch (e) {
      setError(getErrorKey(e));
      setLoading(false);
    }
  };

  const input = [styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.border }];
  const common = { style: input, placeholderTextColor: colors.muted, autoCapitalize: 'none' };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={[styles.title, { color: colors.text }]}>{t(isRegister ? 'register' : 'login')}</Text>
      <TextInput {...common} placeholder={t('email')} keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput {...common} placeholder={t('password')} secureTextEntry value={password} onChangeText={setPassword} />
      {isRegister && (
        <TextInput {...common} placeholder={t('confirm')} secureTextEntry value={confirm} onChangeText={setConfirm} />
      )}
      {error && <Text style={[styles.error, { color: colors.error }]}>{t(error)}</Text>}
      <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} onPress={submit} disabled={loading}>
        {loading ? (
          <ActivityIndicator color={colors.onPrimary} />
        ) : (
          <Text style={[styles.buttonText, { color: colors.onPrimary }]}>{t(isRegister ? 'signUp' : 'signIn')}</Text>
        )}
      </TouchableOpacity>
      <TouchableOpacity onPress={onSwitch}>
        <Text style={[styles.link, { color: colors.primary }]}>{t(isRegister ? 'hasAccount' : 'noAccount')}</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

export default function LoginScreen({ navigation }) {
  return <AuthForm onSwitch={() => navigation.navigate('Register')} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 24 },
  input: { borderWidth: 1, borderRadius: 8, padding: 14, marginBottom: 12 },
  error: { marginBottom: 12, textAlign: 'center' },
  button: { borderRadius: 8, padding: 15, alignItems: 'center' },
  buttonText: { fontWeight: 'bold', fontSize: 16 },
  link: { textAlign: 'center', marginTop: 20 },
});

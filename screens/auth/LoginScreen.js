import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Pressable, ActivityIndicator, Animated,
  KeyboardAvoidingView, ScrollView, Platform, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { login, register, getErrorKey } from '../../services/authService';
import { validateAuth } from '../../utils/validators';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

// Champ avec icône, bordure active et bouton pour voir le mot de passe
function Field({ icon, secure, colors, ...props }) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  return (
    <View style={[styles.field, { backgroundColor: colors.card, borderColor: focused ? colors.primary : colors.border }]}>
      <Ionicons name={icon} size={20} color={focused ? colors.primary : colors.muted} />
      <TextInput
        {...props}
        style={[styles.input, { color: colors.text }]}
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        secureTextEntry={secure && !visible}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {secure && (
        <Pressable onPress={() => setVisible(!visible)} hitSlop={8} accessibilityLabel="Afficher le mot de passe">
          <Ionicons name={visible ? 'eye-off' : 'eye'} size={20} color={colors.muted} />
        </Pressable>
      )}
    </View>
  );
}

// Formulaire partagé par la connexion et l'inscription
export function AuthForm({ isRegister, onSwitch }) {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [scale] = useState(() => new Animated.Value(1));
  const press = (value) =>
    Animated.spring(scale, { toValue: value, useNativeDriver: Platform.OS !== 'web' }).start();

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

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={[styles.hero, { backgroundColor: colors.primary }]}>
          <Ionicons name="film" size={48} color={colors.onPrimary} />
          <Text style={[styles.brand, { color: colors.onPrimary }]}>MovieTrack</Text>
        </View>
        <View style={styles.form}>
          <Text style={[styles.title, { color: colors.text }]}>{t(isRegister ? 'register' : 'login')}</Text>
          <Field colors={colors} icon="mail" placeholder={t('email')} keyboardType="email-address" value={email} onChangeText={setEmail} />
          <Field colors={colors} icon="lock-closed" secure placeholder={t('password')} value={password} onChangeText={setPassword} />
          {isRegister && (
            <Field colors={colors} icon="lock-closed" secure placeholder={t('confirm')} value={confirm} onChangeText={setConfirm} />
          )}
          {error && <Text style={[styles.error, { color: colors.error }]}>{t(error)}</Text>}
          <Animated.View style={{ transform: [{ scale }] }}>
            <Pressable
              style={[styles.button, { backgroundColor: colors.primary }]}
              onPress={submit}
              onPressIn={() => press(0.96)}
              onPressOut={() => press(1)}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={colors.onPrimary} />
              ) : (
                <Text style={[styles.buttonText, { color: colors.onPrimary }]}>{t(isRegister ? 'signUp' : 'signIn')}</Text>
              )}
            </Pressable>
          </Animated.View>
          <TouchableOpacity onPress={onSwitch}>
            <Text style={[styles.link, { color: colors.primary }]}>{t(isRegister ? 'hasAccount' : 'noAccount')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default function LoginScreen({ navigation }) {
  return <AuthForm onSwitch={() => navigation.navigate('Register')} />;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1 },
  hero: { alignItems: 'center', paddingVertical: 48, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  brand: { fontSize: 32, fontWeight: 'bold', marginTop: 8 },
  form: { width: '100%', maxWidth: 420, alignSelf: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  field: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 2, borderRadius: 14, paddingHorizontal: 14, marginBottom: 12 },
  input: { flex: 1, paddingVertical: 14 },
  error: { marginBottom: 12, textAlign: 'center' },
  button: { borderRadius: 28, padding: 16, alignItems: 'center', marginTop: 8 },
  buttonText: { fontWeight: 'bold', fontSize: 16 },
  link: { textAlign: 'center', marginTop: 20 },
});
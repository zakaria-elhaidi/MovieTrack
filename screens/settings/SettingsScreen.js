import React from 'react';
import { View, Text, Switch, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { logout, getErrorKey } from '../../services/authService';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const row = [styles.row, { backgroundColor: colors.card, borderColor: colors.border }];

  const handleLogout = () => logout().catch((e) => Alert.alert(t(getErrorKey(e))));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={row}>
        <Text style={{ color: colors.text }}>{t('darkTheme')}</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>
      <View style={row}>
        <Text style={{ color: colors.text }}>{t('language')}</Text>
        <View style={styles.langs}>
          {[['fr', 'Français'], ['en', 'English']].map(([code, label]) => (
            <TouchableOpacity key={code} onPress={() => setLanguage(code)}>
              <Text style={{ color: language === code ? colors.primary : colors.muted, fontWeight: 'bold' }}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} onPress={handleLogout}>
        <Text style={{ color: colors.onPrimary, fontWeight: 'bold' }}>{t('logout')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderRadius: 8, padding: 16, marginBottom: 12 },
  langs: { flexDirection: 'row', gap: 16 },
  button: { borderRadius: 8, padding: 15, alignItems: 'center', marginTop: 12 },
});

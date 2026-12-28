import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import MovieDetailsScreen from '../screens/movies/MovieDetailsScreen';
import StatisticsScreen from '../screens/statistics/StatisticsScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const Stack = createNativeStackNavigator();
const TITLES = {
  fr: { details: 'Détail du film', stats: 'Statistiques', settings: 'Paramètres' },
  en: { details: 'Movie details', stats: 'Statistics', settings: 'Settings' },
};

export default function RootNavigator({ user }) {
  const { isDark, colors } = useTheme();
  const base = isDark ? DarkTheme : DefaultTheme;
  // Couleurs bordeaux appliquées aux en-têtes et à la barre d'onglets
  const navTheme = { ...base, colors: { ...base.colors, ...colors } };
  const { language } = useLanguage();
  const t = TITLES[language] || TITLES.fr;

  return (
    <NavigationContainer theme={navTheme}>
      {user ? (
        <Stack.Navigator>
          <Stack.Screen name="Main" component={MainTabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: t.details }} />
          <Stack.Screen name="Statistics" component={StatisticsScreen} options={{ title: t.stats }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: t.settings }} />
        </Stack.Navigator>
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}
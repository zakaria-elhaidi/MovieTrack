import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onAuthChange } from '../services/authService';
import { lightColors, darkColors } from '../constants/colors';

// Préférence sauvegardée séparément pour chaque compte
export function useUserPreference(name, defaultValue) {
  const [uid, setUid] = useState('guest');
  const [value, setValue] = useState(defaultValue);

  useEffect(() => onAuthChange((user) => setUid(user ? user.uid : 'guest')), []);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(`${name}_${uid}`)
      .then((saved) => active && setValue(saved ?? defaultValue))
      .catch(() => {});
    return () => { active = false; };
  }, [uid]);

  const save = (next) => {
    setValue(next);
    AsyncStorage.setItem(`${name}_${uid}`, next).catch(() => {});
  };

  return [value, save];
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useUserPreference('theme', 'light');
  const isDark = theme === 'dark';
  const value = {
    isDark,
    colors: isDark ? darkColors : lightColors,
    toggleTheme: () => setTheme(isDark ? 'light' : 'dark'),
  };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

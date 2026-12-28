import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './navigation/RootNavigator';
import { subscribeToAuth } from './services/authService';
import { createUserStore } from './store/store';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  // undefined = vérification en cours, null = déconnecté
  const [user, setUser] = useState(undefined);
  useEffect(() => subscribeToAuth(setUser), []);

  // Un store par compte : les listes de chacun restent séparées
  const userStore = useMemo(() => {
    if (user) {
      return createUserStore(user.uid);
    }
    return null;
  }, [user]);

  if (user === undefined) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  let uid = 'guest';
  if (user) {
    uid = user.uid;
  }

  const content = (
    <ThemeProvider key={uid} uid={uid}>
      <LanguageProvider uid={uid}>
        <RootNavigator user={user} />
      </LanguageProvider>
    </ThemeProvider>
  );

  return (
    <SafeAreaProvider>
      {userStore ? (
        <Provider key={uid} store={userStore.store}>
          <PersistGate loading={<ActivityIndicator style={{ flex: 1 }} />} persistor={userStore.persistor}>
            {content}
          </PersistGate>
        </Provider>
      ) : content}
    </SafeAreaProvider>
  );
}

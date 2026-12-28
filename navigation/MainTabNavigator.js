import React from 'react';
import { View, Pressable } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/home/HomeScreen';
import SearchScreen from '../screens/search/SearchScreen';
import WatchlistScreen from '../screens/watchlist/WatchlistScreen';
import WatchedScreen from '../screens/watched/WatchedScreen';
import { useLanguage } from '../context/LanguageContext';

const Tab = createBottomTabNavigator();
const TABS = [
  { name: 'Home', component: HomeScreen, icon: 'home', fr: 'Accueil', en: 'Home' },
  { name: 'Search', component: SearchScreen, icon: 'search', fr: 'Recherche', en: 'Search' },
  { name: 'Watchlist', component: WatchlistScreen, icon: 'bookmark', fr: 'Watchlist', en: 'Watchlist' },
  { name: 'Watched', component: WatchedScreen, icon: 'checkmark-circle', fr: 'Vus', en: 'Watched' },
];

function HeaderButtons({ navigation, color }) {
  return (
    <View style={{ flexDirection: 'row', gap: 16, marginRight: 16 }}>
      <Pressable onPress={() => navigation.navigate('Statistics')} accessibilityLabel="Statistics" hitSlop={8}>
        <Ionicons name="stats-chart" size={22} color={color} />
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Settings')} accessibilityLabel="Settings" hitSlop={8}>
        <Ionicons name="settings" size={22} color={color} />
      </Pressable>
    </View>
  );
}

export default function MainTabNavigator() {
  const { language } = useLanguage();
  return (
    <Tab.Navigator
      screenOptions={({ navigation }) => ({
        headerRight: ({ tintColor }) => <HeaderButtons navigation={navigation} color={tintColor} />,
      })}
    >
      {TABS.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={{
            title: tab[language] || tab.fr,
            tabBarIcon: ({ color, size }) => <Ionicons name={tab.icon} color={color} size={size} />,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

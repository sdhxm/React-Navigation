import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from '@/screens/HomeScreen';
import DetailScreen from '@/screens/DetailScreen';
import ReviewScreen from '@/screens/ReviewScreen';
import ExploreScreen from '@/screens/ExploreScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import { C } from '@/screens/data';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const tema = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: C.bg, card: C.bg, text: C.text, border: C.line, primary: C.gold },
};

const headerDasar = {
  headerStyle: { backgroundColor: C.bg },
  headerTintColor: C.text,
  headerTitleStyle: { fontWeight: '800' as const },
  headerShadowVisible: false,
};

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={headerDasar}>
      <Stack.Screen name="HomeList" component={HomeScreen} options={{ title: 'Beranda' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: '' }} />
      <Stack.Screen name="Review" component={ReviewScreen} options={{ title: 'Tulis Ulasan' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer theme={tema}>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          ...headerDasar,
          tabBarActiveTintColor: C.gold,
          tabBarInactiveTintColor: C.muted,
          tabBarStyle: { backgroundColor: C.card, borderTopColor: C.line, height: 64, paddingBottom: 10, paddingTop: 8 },
          tabBarLabelStyle: { fontWeight: '700', fontSize: 11 },
          tabBarIcon: ({ focused, color, size }) => {
            let icon: React.ComponentProps<typeof Ionicons>['name'] = 'home-outline';
            if (route.name === 'Home') icon = focused ? 'home' : 'home-outline';
            else if (route.name === 'Explore') icon = focused ? 'compass' : 'compass-outline';
            else if (route.name === 'Profile') icon = focused ? 'person' : 'person-outline';
            return <Ionicons name={icon} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} options={{ title: 'Home', headerShown: false }} />
        <Tab.Screen name="Explore" component={ExploreScreen} options={{ title: 'Explore' }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
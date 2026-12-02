import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '@/screens/HomeScreen';
import DetailScreen from '@/screens/DetailScreen';
import ExploreScreen from '@/screens/ExploreScreen';
import ProfileScreen from '@/screens/ProfileScreen';
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();
// Stack untuk Tab Home (Nested Navigator)
function HomeStack() {
 return (
 <Stack.Navigator
 screenOptions={{
 headerStyle: { backgroundColor: '#1E3A5F' },
 headerTintColor: '#FFFFFF', headerTitleStyle: { fontWeight: '700' },
 }}
 >
 <Stack.Screen name="HomeList" component={HomeScreen} options={{ title: 'Beranda' }} />
 <Stack.Screen
 name="Detail" component={DetailScreen}
 options={({ route }: any) => ({ title: route.params?.judul || 'Detail Materi' })}
 />
 </Stack.Navigator>
 );
}
// Navigasi utama dengan Bottom Tab
export default function App() {
 return (
 <NavigationContainer>
 <Tab.Navigator
 screenOptions={({ route }) => ({
 headerStyle: { backgroundColor: '#1E3A5F' },
 headerTintColor: '#FFFFFF', headerTitleStyle: { fontWeight: '700' },
 tabBarActiveTintColor: '#D9531E', tabBarInactiveTintColor: '#64748B',
 tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 6 },
 tabBarIcon: ({ focused, color, size }) => {
 let iconName: React.ComponentProps<typeof Ionicons>['name'] = 'home-outline';
 if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
 else if (route.name === 'Explore') iconName = focused ? 'compass' : 'compass-outline';
 else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
 return <Ionicons name={iconName} size={size} color={color} />;
 },
 })}
 >
 {/* Sembunyikan header Tab Home agar tidak ganda dengan HomeStack */}
 <Tab.Screen name="Home" component={HomeStack} options={{ title: 'Home', headerShown: false }} />
 <Tab.Screen name="Explore" component={ExploreScreen} options={{ title: 'Explore' }} />
 <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
 </Tab.Navigator>
 </NavigationContainer>
 );
}
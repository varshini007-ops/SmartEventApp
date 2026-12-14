
import { Stack } from 'expo-router';
import { AppProvider } from '../context/AppContext';

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#252525' },
          headerTintColor: '#E8B923',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#252525' },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ title: 'Login' }} />
        <Stack.Screen name="register" options={{ title: 'Register' }} />
        <Stack.Screen name="home" options={{ title: 'Events' }} />
        <Stack.Screen name="event-details" options={{ title: 'Event Details' }} />
        <Stack.Screen name="profile" options={{ title: 'My Profile' }} />
        <Stack.Screen name="location" options={{ title: 'My Location' }} />
      </Stack>
    </AppProvider>
  );
}

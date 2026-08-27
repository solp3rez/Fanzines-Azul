import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="scanner" options={{ title: 'Scanner' }} />
      <Stack.Screen name="page1" options={{ title: 'Page 1' }} />
      <Stack.Screen name="page2" options={{ title: 'Page 2' }} />
      <Stack.Screen name="page3" options={{ title: 'Page 3' }} />
    </Stack>
  );
}
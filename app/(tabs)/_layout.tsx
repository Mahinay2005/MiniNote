import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack 
      screenOptions={{ 
        headerStyle: { backgroundColor: '#000000ff' }, 
        headerTintColor: '#ffffffff',
        headerTitleStyle: { fontWeight: 'bold' } 
      }} 
    >
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="otes" options={{ title: 'Notes' }} />
      <Stack.Screen name="detail" options={{ title: 'Note Detail' }} />
      <Stack.Screen name="add" options={{ title: 'Add Note' }} />
    </Stack>
  );
}
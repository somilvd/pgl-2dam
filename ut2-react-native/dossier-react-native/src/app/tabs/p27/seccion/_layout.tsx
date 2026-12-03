import { Stack } from 'expo-router';

export default function SeccionStackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'Listado de Sección' }}
      />
      <Stack.Screen
        name="detalle"
        options={{ title: 'Detalle del Elemento' }}
      />
    </Stack>
  );
}

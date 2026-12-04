import { Stack } from 'expo-router';

export default function SeccionLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{
                    title: 'Pokémon',
                }}
            />

            <Stack.Screen
                name="detalle"
                options={{
                    title: 'Detalle del Pokémon',
                }}
            />
        </Stack>
    );
}

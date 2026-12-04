import { Tabs } from 'expo-router';

export default function TabsLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="seccion"
                options={{
                    title: 'Pokémon',
                    headerShown: false,
                }}
            />

            <Tabs.Screen
                name="perfil"
                options={{
                    title: 'Perfil',
                }}
            />
        </Tabs>
    );
}

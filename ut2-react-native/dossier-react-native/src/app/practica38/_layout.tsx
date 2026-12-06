import { Tabs } from 'expo-router';

export default function PropietariosLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="anadir-propietario"
                options={{
                    title: 'Añadir propietario',
                }}
            />

            <Tabs.Screen
                name="anadir-casa"
                options={{
                    title: 'Añadir casa',
                }}
            />

            <Tabs.Screen
                name="asignar"
                options={{
                    title: 'Asignar casas',
                }}
            />

            <Tabs.Screen
                name="consultar"
                options={{
                    title: 'Consultar propietarios',
                }}
            />
        </Tabs>
    );
}
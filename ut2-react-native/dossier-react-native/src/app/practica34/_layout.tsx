import { Tabs } from 'expo-router';

export default function TiendaLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="anadir"
                options={{
                    title: 'Añadir producto',
                }}
            />

            <Tabs.Screen
                name="consultar"
                options={{
                    title: 'Consultar productos',
                }}
            />
        </Tabs>
    );
}
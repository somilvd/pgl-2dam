import { Tabs } from 'expo-router';

export default function CategoriasLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="anadir"
                options={{
                    title: 'Añadir categoría',
                }}
            />

            <Tabs.Screen
                name="consultar"
                options={{
                    title: 'Consultar categorías',
                }}
            />

            <Tabs.Screen
                name="mostrar"
                options={{
                    title: 'Mostrar categorías',
                }}
            />
        </Tabs>
    );
}
import { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRouter, type Href } from 'expo-router';

type Pokemon = {
    name: string;
    url: string;
};

export default function SeccionScreen() {
    const [pokemon, setPokemon] = useState<Pokemon[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const router = useRouter();

    async function cargarPokemon() {
        try {
            setCargando(true);
            setError('');

            const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');

            if (!respuesta.ok) {
                throw new Error('No se pudieron obtener los Pokémon');
            }

            const datos = await respuesta.json();
            setPokemon(datos.results);
        } catch (e) {
            setError('Ha ocurrido un error al cargar los Pokémon');
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarPokemon();
    }, []);

    if (cargando) {
        return (
            <View style={styles.contenedor}>
                <ActivityIndicator size="large" />
                <Text>Cargando Pokémon...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.contenedor}>
                <Text>{error}</Text>
                <Button title="Reintentar" onPress={cargarPokemon} />
            </View>
        );
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Lista de Pokémon</Text>

            <FlatList
                data={pokemon}
                keyExtractor={(item) => item.name}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.elemento}
                        onPress={() => router.push({
                            pathname: '/tabs/p27/seccion/detalle',
                            params: { nombre: item.name }
                        })}
                    >
                        <Text style={styles.nombre}>{item.name}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    elemento: {
        padding: 15,
        backgroundColor: '#eeeeee',
        marginBottom: 10,
        borderRadius: 8,
    },
    nombre: {
        fontSize: 18,
        textTransform: 'capitalize',
    },
});

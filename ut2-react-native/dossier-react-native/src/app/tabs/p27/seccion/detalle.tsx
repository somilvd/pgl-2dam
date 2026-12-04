import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

type DatosPokemon = {
    name: string;
    id: number;
    height: number;
    weight: number;
    types: {
        type: {
            name: string;
        };
    }[];
};

export default function DetalleScreen() {
    const { nombre } = useLocalSearchParams<{ nombre: string }>();

    const [pokemon, setPokemon] = useState<DatosPokemon | null>(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    async function cargarDetalle() {
        try {
            setCargando(true);
            setError('');

            const respuesta = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${nombre}`
            );

            if (!respuesta.ok) {
                throw new Error('No se pudieron obtener los datos');
            }

            const datos = await respuesta.json();
            setPokemon(datos);
        } catch (e) {
            setError('Ha ocurrido un error al cargar el Pokémon');
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarDetalle();
    }, [nombre]);

    if (cargando) {
        return (
            <View style={styles.contenedor}>
                <ActivityIndicator size="large" />
                <Text>Cargando detalle...</Text>
            </View>
        );
    }

    if (error || !pokemon) {
        return (
            <View style={styles.contenedor}>
                <Text>{error || 'No se ha encontrado el Pokémon'}</Text>
            </View>
        );
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>{pokemon.name}</Text>

            <Text>Número: {pokemon.id}</Text>
            <Text>Altura: {pokemon.height / 10} m</Text>
            <Text>Peso: {pokemon.weight / 10} kg</Text>

            <Text style={styles.subtitulo}>Tipos:</Text>

            {pokemon.types.map((tipo) => (
                <Text key={tipo.type.name}>
                    {tipo.type.name}
                </Text>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        marginBottom: 20,
    },
    subtitulo: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 15,
    },
});

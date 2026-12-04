import { useEffect, useState } from 'react';
import {
    View,
    Text,
    Image,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { obtenerPokemon, type Pokemon } from '../../../api/pokemon';

export default function DetallePokemon() {
    const { nombre } = useLocalSearchParams<{ nombre: string }>();

    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        cargarPokemon();
    }, [nombre]);

    async function cargarPokemon() {
        try {
            setCargando(true);
            setError('');

            const datos = await obtenerPokemon(nombre);
            setPokemon(datos);
        } catch {
            setError('No se pudo cargar la información del Pokémon.');
        } finally {
            setCargando(false);
        }
    }

    if (cargando) {
        return (
            <View style={styles.centro}>
                <ActivityIndicator size="large" color="#DC2626" />
                <Text>Cargando información...</Text>
            </View>
        );
    }

    if (error || !pokemon) {
        return (
            <View style={styles.centro}>
                <Text>{error || 'Pokémon no encontrado.'}</Text>
            </View>
        );
    }

    return (
        <View style={styles.contenedor}>
            {pokemon.sprites.front_default && (
                <Image
                    source={{ uri: pokemon.sprites.front_default }}
                    style={styles.imagen}
                />
            )}

            <Text style={styles.nombre}>{pokemon.name}</Text>
            <Text>Número: {pokemon.id}</Text>
            <Text>Altura: {pokemon.height / 10} m</Text>
            <Text>Peso: {pokemon.weight / 10} kg</Text>

            <Text style={styles.titulo}>Tipos</Text>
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
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#F3F4F6',
    },
    centro: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imagen: {
        width: 180,
        height: 180,
    },
    nombre: {
        fontSize: 28,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        marginBottom: 15,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 15,
    },
});

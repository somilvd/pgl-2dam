import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { obtenerPokemons, type Pokemon } from '../../../api/pokemon';
import PokemonCard from '../../../components/PokemonCard';

export default function ListaPokemon() {
    const [pokemones, setPokemons] = useState<Pokemon[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    const router = useRouter();

    useEffect(() => {
        cargarPokemons();
    }, []);

    async function cargarPokemons() {
        try {
            setCargando(true);
            setError('');

            const datos = await obtenerPokemons();
            setPokemons(datos);
        } catch {
            setError('No se pudieron cargar los Pokémon. Comprueba tu conexión.');
        } finally {
            setCargando(false);
        }
    }

    if (cargando) {
        return (
            <View style={styles.centro}>
                <ActivityIndicator size="large" color="#DC2626" />
                <Text>Cargando Pokémon...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.centro}>
                <Text>{error}</Text>
                <Text onPress={cargarPokemons} style={styles.reintentar}>
                    Volver a intentar
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.contenedor}>
            <FlatList
                data={pokemones}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <PokemonCard
                        pokemon={item}
                        onPress={() =>
                            router.push({
                                pathname: '/pokemon/p28/detalle',
                                params: { nombre: item.name },
                            })
                        }
                    />
                )}
                ListEmptyComponent={
                    <Text>No se han encontrado Pokémon.</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        padding: 15,
    },
    centro: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    reintentar: {
        color: '#DC2626',
        fontWeight: 'bold',
        marginTop: 15,
    },
});

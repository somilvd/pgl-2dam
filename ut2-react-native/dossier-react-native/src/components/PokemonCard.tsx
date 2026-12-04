import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import type { Pokemon } from '../api/pokemon';

type Props = {
    pokemon: Pokemon;
    onPress: () => void;
};

export default function PokemonCard({ pokemon, onPress }: Props) {
    return (
        <TouchableOpacity style={styles.tarjeta} onPress={onPress}>
            {pokemon.sprites.front_default && (
                <Image
                    source={{ uri: pokemon.sprites.front_default }}
                    style={styles.imagen}
                />
            )}

            <Text style={styles.nombre}>{pokemon.name}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 12,
        marginBottom: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    imagen: {
        width: 70,
        height: 70,
        marginRight: 15,
    },
    nombre: {
        fontSize: 18,
        fontWeight: 'bold',
        textTransform: 'capitalize',
    },
});

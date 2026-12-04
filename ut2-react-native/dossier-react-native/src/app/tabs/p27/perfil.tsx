import { View, Text, StyleSheet } from 'react-native';

export default function PerfilScreen() {
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Mi perfil</Text>
            <Text style={styles.texto}>Bienvenido a tu perfil.</Text>
            <Text style={styles.texto}>
                Desde aquí podrás consultar tu información.
            </Text>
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
        marginBottom: 15,
    },
    texto: {
        fontSize: 16,
        marginBottom: 10,
        textAlign: 'center',
    },
});

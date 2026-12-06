import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Alert,
} from 'react-native';

import {
    prepararBaseDatosPropietarios,
    guardarCasa,
} from '../../api/propietarios';

export default function AnadirCasaScreen() {
    const [codigoCasa, setCodigoCasa] = useState('');
    const [direccion, setDireccion] = useState('');

    async function anadirCasa() {
        if (codigoCasa.trim() === '' || direccion.trim() === '') {
            Alert.alert('Error', 'Rellena todos los campos');
            return;
        }

        try {
            await prepararBaseDatosPropietarios();

            await guardarCasa(
                codigoCasa.trim(),
                direccion.trim()
            );

            Alert.alert('Correcto', 'Casa guardada');

            setCodigoCasa('');
            setDireccion('');
        } catch (error) {
            Alert.alert(
                'Error',
                'No se pudo guardar la casa. Comprueba que el código no esté repetido.'
            );
            console.log(error);
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Añadir casa</Text>

            <TextInput
                style={styles.input}
                placeholder="Código de casa"
                value={codigoCasa}
                onChangeText={setCodigoCasa}
            />

            <TextInput
                style={styles.input}
                placeholder="Dirección"
                value={direccion}
                onChangeText={setDireccion}
            />

            <Button
                title="Guardar casa"
                onPress={anadirCasa}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        gap: 15,
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#999',
        borderRadius: 5,
        padding: 12,
    },
});
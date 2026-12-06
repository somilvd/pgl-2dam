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
    guardarPropietario,
} from '../../api/propietarios';

export default function AnadirPropietarioScreen() {
    const [nombre, setNombre] = useState('');

    async function anadirPropietario() {
        if (nombre.trim() === '') {
            Alert.alert('Error', 'Introduce el nombre del propietario');
            return;
        }

        try {
            await prepararBaseDatosPropietarios();
            await guardarPropietario(nombre.trim());

            Alert.alert('Correcto', 'Propietario guardado');

            setNombre('');
        } catch (error) {
            Alert.alert('Error', 'No se pudo guardar el propietario');
            console.log(error);
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Añadir propietario</Text>

            <TextInput
                style={styles.input}
                placeholder="Nombre del propietario"
                value={nombre}
                onChangeText={setNombre}
            />

            <Button
                title="Guardar propietario"
                onPress={anadirPropietario}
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
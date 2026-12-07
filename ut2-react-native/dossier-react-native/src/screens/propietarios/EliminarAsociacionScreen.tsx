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
    eliminarAsociacion,
} from '../../api/propietarios';

export default function EliminarAsociacionScreen() {
    const [propietarioId, setPropietarioId] = useState('');
    const [codigoCasa, setCodigoCasa] = useState('');

    async function eliminar() {
        if (propietarioId.trim() === '' || codigoCasa.trim() === '') {
            Alert.alert('Error', 'Rellena todos los campos');
            return;
        }

        const id = Number(propietarioId);

        if (!Number.isInteger(id) || id <= 0) {
            Alert.alert('Error', 'Introduce un identificador válido');
            return;
        }

        try {
            await prepararBaseDatosPropietarios();

            await eliminarAsociacion(id, codigoCasa.trim());

            Alert.alert(
                'Correcto',
                'Se ha eliminado la asociación (si existía)'
            );

            setPropietarioId('');
            setCodigoCasa('');
        } catch (error) {
            Alert.alert('Error', 'No se pudo eliminar la asociación');
            console.log(error);
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Eliminar asociación</Text>

            <TextInput
                style={styles.input}
                placeholder="ID del propietario"
                keyboardType="numeric"
                value={propietarioId}
                onChangeText={setPropietarioId}
            />

            <TextInput
                style={styles.input}
                placeholder="Código de casa"
                value={codigoCasa}
                onChangeText={setCodigoCasa}
            />

            <Button
                title="Eliminar asociación"
                onPress={eliminar}
                color="#DC2626"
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
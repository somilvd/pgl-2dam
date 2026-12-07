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
    guardarVariasCasas,
} from '../../api/propietarios';

export default function TransaccionesScreen() {
    const [codigo1, setCodigo1] = useState('');
    const [direccion1, setDireccion1] = useState('');
    const [codigo2, setCodigo2] = useState('');
    const [direccion2, setDireccion2] = useState('');

    async function guardar() {
        if (
            codigo1.trim() === '' ||
            direccion1.trim() === '' ||
            codigo2.trim() === '' ||
            direccion2.trim() === ''
        ) {
            Alert.alert('Error', 'Rellena todos los campos');
            return;
        }

        if (codigo1.trim() === codigo2.trim()) {
            Alert.alert('Error', 'Los códigos de las casas deben ser diferentes');
            return;
        }

        try {
            await prepararBaseDatosPropietarios();

            await guardarVariasCasas([
                {
                    codigo_casa: codigo1.trim(),
                    direccion: direccion1.trim(),
                },
                {
                    codigo_casa: codigo2.trim(),
                    direccion: direccion2.trim(),
                },
            ]);

            Alert.alert('Correcto', 'Las dos casas se han guardado correctamente');

            setCodigo1('');
            setDireccion1('');
            setCodigo2('');
            setDireccion2('');
        } catch (error) {
            Alert.alert(
                'Error en la transacción',
                'No se han guardado las casas. Comprueba que los códigos no estén repetidos.'
            );
            console.log(error);
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Guardar casas con transacción</Text>

            <Text style={styles.subtitulo}>Primera casa</Text>

            <TextInput
                style={styles.input}
                placeholder="Código de casa"
                value={codigo1}
                onChangeText={setCodigo1}
            />

            <TextInput
                style={styles.input}
                placeholder="Dirección"
                value={direccion1}
                onChangeText={setDireccion1}
            />

            <Text style={styles.subtitulo}>Segunda casa</Text>

            <TextInput
                style={styles.input}
                placeholder="Código de casa"
                value={codigo2}
                onChangeText={setCodigo2}
            />

            <TextInput
                style={styles.input}
                placeholder="Dirección"
                value={direccion2}
                onChangeText={setDireccion2}
            />

            <Button
                title="Guardar las dos casas"
                onPress={guardar}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        gap: 12,
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitulo: {
        fontSize: 17,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#999',
        borderRadius: 5,
        padding: 12,
    },
});
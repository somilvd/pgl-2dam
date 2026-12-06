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
    prepararCategorias,
    guardarCategoria,
} from '../../api/categorias';

export default function AnadirCategoriaScreen() {
    const [nombre, setNombre] = useState('');

    async function altaCategoria() {
        if (!nombre.trim()) {
            Alert.alert('Error', 'Introduce el nombre de la categoría.');
            return;
        }

        try {
            await prepararCategorias();
            await guardarCategoria(nombre.trim());

            Alert.alert('Correcto', 'Categoría guardada correctamente.');
            setNombre('');
        } catch {
            Alert.alert('Error', 'No se pudo guardar la categoría.');
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Añadir categoría</Text>

            <Text style={styles.etiqueta}>Nombre</Text>
            <TextInput
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
                placeholder="Nombre de la categoría"
            />

            <Button
                title="Guardar categoría"
                onPress={altaCategoria}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 25,
    },
    etiqueta: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 18,
    },
});
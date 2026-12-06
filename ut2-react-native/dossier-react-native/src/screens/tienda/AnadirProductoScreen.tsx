import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    Switch,
    StyleSheet,
    Alert,
} from 'react-native';
import {
    prepararBaseDatos,
    guardarProducto,
} from '../../api/productos';

export default function AnadirProductoScreen() {
    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [stock, setStock] = useState('');
    const [retirado, setRetirado] = useState(false);

    async function altaProducto() {
        if (!nombre.trim() || !precio.trim() || !stock.trim()) {
            Alert.alert('Error', 'Completa todos los campos.');
            return;
        }

        if (
            isNaN(Number(precio)) ||
            Number(precio) < 0 ||
            isNaN(Number(stock)) ||
            !Number.isInteger(Number(stock)) ||
            Number(stock) < 0
        ) {
            Alert.alert('Error', 'Introduce un precio y un stock válidos.');
            return;
        }

        try {
            await prepararBaseDatos();

            await guardarProducto(
                nombre.trim(),
                Number(precio),
                Number(stock),
                retirado ? 1 : 0
            );

            Alert.alert('Correcto', 'Producto guardado correctamente.');

            setNombre('');
            setPrecio('');
            setStock('');
            setRetirado(false);
        } catch {
            Alert.alert('Error', 'No se pudo guardar el producto.');
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Añadir producto</Text>

            <Text style={styles.etiqueta}>Nombre</Text>
            <TextInput
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
                placeholder="Nombre del producto"
            />

            <Text style={styles.etiqueta}>Precio</Text>
            <TextInput
                style={styles.input}
                value={precio}
                onChangeText={setPrecio}
                placeholder="Precio"
                keyboardType="decimal-pad"
            />

            <Text style={styles.etiqueta}>Stock</Text>
            <TextInput
                style={styles.input}
                value={stock}
                onChangeText={setStock}
                placeholder="Unidades disponibles"
                keyboardType="numeric"
            />

            <View style={styles.fila}>
                <Text style={styles.etiqueta}>Retirado</Text>
                <Switch
                    value={retirado}
                    onValueChange={setRetirado}
                />
            </View>

            <Button
                title="Guardar producto"
                onPress={altaProducto}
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
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
});

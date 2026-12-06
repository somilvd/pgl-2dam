import { useEffect, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    Switch,
    StyleSheet,
    Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import {
    prepararBaseDatos,
    guardarProducto,
} from '../../api/productos';
import {
    prepararCategorias,
    obtenerCategorias,
    Categoria,
} from '../../api/categorias';

export default function AnadirProductoScreen() {
    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [stock, setStock] = useState('');
    const [retirado, setRetirado] = useState(false);
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [categoriaId, setCategoriaId] = useState<number | null>(null);

    async function cargarCategorias() {
        try {
            await prepararCategorias();

            const datos = await obtenerCategorias();
            setCategorias(datos);

            if (datos.length > 0) {
                setCategoriaId(datos[0].id);
            }
        } catch {
            Alert.alert('Error', 'No se pudieron cargar las categorías.');
        }
    }

    useEffect(() => {
        cargarCategorias();
    }, []);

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

        if (categoriaId === null) {
            Alert.alert('Error', 'Primero debes crear y seleccionar una categoría.');
            return;
        }

        try {
            await prepararBaseDatos();

            await guardarProducto(
                nombre.trim(),
                Number(precio),
                Number(stock),
                retirado ? 1 : 0,
                categoriaId
            );

            Alert.alert('Correcto', 'Producto guardado correctamente.');

            setNombre('');
            setPrecio('');
            setStock('');
            setRetirado(false);
        } catch (error) {
            console.log('Error al guardar el producto:', error);
            Alert.alert('Error', String(error));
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

        <Text style={styles.etiqueta}>Categoría</Text>
        <View style={styles.selector}>
            <Picker
                selectedValue={categoriaId}
                onValueChange={(valor) => setCategoriaId(valor)}
            >
                {categorias.map((categoria) => (
                    <Picker.Item
                        key={categoria.id}
                        label={categoria.nombre}
                        value={categoria.id}
                    />
                ))}
            </Picker>
        </View>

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
    selector: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        marginBottom: 18,
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
});

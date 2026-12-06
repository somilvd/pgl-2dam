
import { useEffect, useState } from 'react';
import {
    Button,
    FlatList,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from 'react-native';
import {
    obtenerProductos,
    prepararBaseDatos,
    Producto,
} from '../../api/productos';

export default function ConsultarProductosScreen() {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [nombre, setNombre] = useState('');
    const [precioMin, setPrecioMin] = useState('');
    const [precioMax, setPrecioMax] = useState('');
    const [ordenar, setOrdenar] = useState(false);

    async function cargarProductos(ordenActual = ordenar) {
        try {
            await prepararBaseDatos();

            const datos = await obtenerProductos(
                nombre.trim(),
                precioMin,
                precioMax,
                ordenActual
            );

            setProductos(datos);
        } catch {
            console.log('Error al recuperar los productos.');
        }
    }

    useEffect(() => {
        cargarProductos();
    }, []);

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Consultar productos</Text>

            <TextInput
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
                placeholder="Buscar por nombre"
            />

            <TextInput
                style={styles.input}
                value={precioMin}
                onChangeText={setPrecioMin}
                placeholder="Precio mínimo"
                keyboardType="decimal-pad"
            />

            <TextInput
                style={styles.input}
                value={precioMax}
                onChangeText={setPrecioMax}
                placeholder="Precio máximo"
                keyboardType="decimal-pad"
            />

            <View style={styles.fila}>
                <Text>Ordenar por nombre (A-Z)</Text>
                <Switch
                    value={ordenar}
                    onValueChange={(valor) => {
                        setOrdenar(valor);
                        cargarProductos(valor);
                    }}
                />
            </View>

            <Button
                title="Buscar productos"
                onPress={() => cargarProductos()}
            />

            <FlatList
                style={styles.lista}
                data={productos}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={
                    <Text style={styles.mensaje}>
                        No se encontraron productos.
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        <Text style={styles.nombre}>
                            {item.nombre}
                        </Text>
                        <Text>Precio: {item.precio} €</Text>
                        <Text>Stock: {item.stock}</Text>
                        <Text>
                            Retirado: {item.retirado === 1 ? 'Sí' : 'No'}
                        </Text>
                        <Text>
                            Categoría: {item.categoria ?? 'Sin categoría'}
                        </Text>
                    </View>
                )}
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
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
    },
    lista: {
        marginTop: 15,
    },
    tarjeta: {
        padding: 15,
        marginBottom: 10,
        backgroundColor: '#eee',
        borderRadius: 8,
    },
    nombre: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    mensaje: {
        textAlign: 'center',
        marginTop: 20,
    },
});

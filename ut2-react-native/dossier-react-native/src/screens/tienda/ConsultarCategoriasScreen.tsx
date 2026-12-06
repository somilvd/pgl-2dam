import { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import {
    prepararCategorias,
    obtenerCategoriasConProductos,
    CategoriaConProductos,
} from '../../api/categorias';
import { prepararBaseDatos } from '../../api/productos';

export default function ConsultarCategoriasScreen() {
    const [categorias, setCategorias] = useState<CategoriaConProductos[]>([]);
    const [cargando, setCargando] = useState(true);

    async function cargarCategorias() {
        try {
            setCargando(true);

            await prepararCategorias();
            await prepararBaseDatos();

            const datos = await obtenerCategoriasConProductos();
            setCategorias(datos);
        } catch {
            console.log('Error al recuperar las categorías y sus productos.');
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarCategorias();
    }, []);

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Categorías y productos</Text>

            {cargando ? (
                <ActivityIndicator size="large" />
            ) : categorias.length === 0 ? (
                <Text style={styles.mensaje}>
                    No hay categorías guardadas.
                </Text>
            ) : (
                <FlatList
                    data={categorias}
                    keyExtractor={(item) =>
                        `${item.id}-${item.producto_id}`
                    }
                    renderItem={({ item }) => (
                        <View style={styles.tarjeta}>
                            <Text style={styles.nombre}>
                                {item.nombre}
                            </Text>

                            {item.producto_id === null ? (
                                <Text style={styles.mensajeProducto}>
                                    Sin productos asociados.
                                </Text>
                            ) : (
                                <View style={styles.producto}>
                                    <Text style={styles.nombreProducto}>
                                        {item.producto_nombre}
                                    </Text>
                                    <Text>
                                        Precio: {item.precio} €
                                    </Text>
                                </View>
                            )}
                        </View>
                    )}
                />
            )}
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
    tarjeta: {
        padding: 15,
        marginBottom: 10,
        backgroundColor: '#eee',
        borderRadius: 8,
    },
    nombre: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    producto: {
        padding: 10,
        marginTop: 5,
        backgroundColor: '#fff',
        borderRadius: 6,
    },
    nombreProducto: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    mensaje: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 20,
    },
    mensajeProducto: {
        fontSize: 14,
        fontStyle: 'italic',
    },
});

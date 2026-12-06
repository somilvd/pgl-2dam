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

export default function MostrarCategoriasScreen() {
    const [categorias, setCategorias] = useState<CategoriaConProductos[]>([]);
    const [cargando, setCargando] = useState(true);

    async function cargarCategorias() {
        try {
            await prepararCategorias();
            await prepararBaseDatos();

            const datos = await obtenerCategoriasConProductos();
            setCategorias(datos);
        } catch (error) {
            console.log('Error al recuperar las categorías:', error);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarCategorias();
    }, []);

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Mostrar categorías</Text>

            {cargando ? (
                <ActivityIndicator size="large" />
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

                            <Text>
                                {JSON.stringify({
                                    producto_id: item.producto_id,
                                    producto: item.producto_nombre,
                                    precio: item.precio,
                                })}
                            </Text>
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
});
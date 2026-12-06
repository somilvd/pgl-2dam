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
    obtenerCategorias,
    Categoria,
} from '../../api/categorias';

export default function ConsultarCategoriasScreen() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [cargando, setCargando] = useState(true);

    async function cargarCategorias() {
        try {
            setCargando(true);
            await prepararCategorias();

            const datos = await obtenerCategorias();
            setCategorias(datos);
        } catch {
            console.log('Error al recuperar las categorías.');
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarCategorias();
    }, []);

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Categorías guardadas</Text>

            {cargando ? (
                <ActivityIndicator size="large" />
            ) : categorias.length === 0 ? (
                <Text style={styles.mensaje}>
                    No hay categorías guardadas.
                </Text>
            ) : (
                <FlatList
                    data={categorias}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.tarjeta}>
                            <Text style={styles.nombre}>
                                {item.nombre}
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
    },
    mensaje: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 20,
    },
});
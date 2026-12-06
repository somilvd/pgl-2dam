import { useCallback, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import {
    prepararBaseDatos,
    obtenerPersonas,
    Persona,
} from '../api/personas';

export default function Practica33Screen() {
    const [personas, setPersonas] = useState<Persona[]>([]);
    const [cargando, setCargando] = useState(true);

    async function cargarPersonas() {
        try {
            setCargando(true);
            await prepararBaseDatos();

            const datos = await obtenerPersonas();
            setPersonas(datos);
        } catch {
            console.log('Error al recuperar las personas.');
        } finally {
            setCargando(false);
        }
    }

    useFocusEffect(
        useCallback(() => {
            cargarPersonas();
        }, [])
    );

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Personas guardadas</Text>

            {cargando ? (
                <ActivityIndicator size="large" />
            ) : personas.length === 0 ? (
                <Text style={styles.mensaje}>
                    No hay personas guardadas.
                </Text>
            ) : (
                <FlatList
                    data={personas}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.tarjeta}>
                            <Text style={styles.nombre}>
                                {item.nombre} {item.apellidos}
                            </Text>
                            <Text>Edad: {item.edad} años</Text>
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
        marginBottom: 5,
    },
    mensaje: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 20,
    },
});

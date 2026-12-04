import { useState } from 'react';
import {
    View,
    Text,
    Button,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import * as Location from 'expo-location';

export default function Practica29Screen() {
    const [permiso, setPermiso] = useState(false);
    const [latitud, setLatitud] = useState<number | null>(null);
    const [longitud, setLongitud] = useState<number | null>(null);
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);

    async function solicitarPermiso() {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status === 'granted') {
            setPermiso(true);
            setMensaje('Permiso de ubicación concedido.');
        } else {
            setPermiso(false);
            setMensaje('Permiso de ubicación rechazado.');
        }
    }

    async function obtenerUbicacion() {
        if (!permiso) {
            setMensaje('Primero debes conceder el permiso de ubicación.');
            return;
        }

        try {
            setCargando(true);
            setMensaje('');

            const ubicacion = await Location.getCurrentPositionAsync({});

            setLatitud(ubicacion.coords.latitude);
            setLongitud(ubicacion.coords.longitude);
        } catch {
            setMensaje('No se pudo obtener la ubicación del dispositivo.');
        } finally {
            setCargando(false);
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Localización del dispositivo</Text>

            <Button
                title="Solicitar permiso"
                onPress={solicitarPermiso}
            />

            <View style={styles.separacion} />

            <Button
                title="Obtener ubicación"
                onPress={obtenerUbicacion}
            />

            {cargando && <ActivityIndicator size="large" />}

            {mensaje !== '' && (
                <Text style={styles.mensaje}>{mensaje}</Text>
            )}

            {latitud !== null && longitud !== null && (
                <View style={styles.resultado}>
                    <Text>Latitud: {latitud}</Text>
                    <Text>Longitud: {longitud}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#F3F4F6',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 25,
    },
    separacion: {
        height: 15,
    },
    mensaje: {
        textAlign: 'center',
        marginTop: 20,
    },
    resultado: {
        marginTop: 25,
        padding: 15,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        gap: 10,
    },
});

import { useState } from 'react';
import {
    View,
    Text,
    Button,
    StyleSheet,
    ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Posicion = {
    latitud: number;
    longitud: number;
    timestamp: number;
};

export default function Practica30Screen() {
    const [mensaje, setMensaje] = useState('');
    const [historial, setHistorial] = useState<Posicion[]>([]);

    async function obtenerUbicacion() {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                setMensaje('Permiso de ubicación rechazado.');
                return;
            }

            const ubicacion = await Location.getCurrentPositionAsync({});

            const nuevaPosicion: Posicion = {
                latitud: ubicacion.coords.latitude,
                longitud: ubicacion.coords.longitude,
                timestamp: Date.now(),
            };

            const texto = await AsyncStorage.getItem('historial');
            const posiciones: Posicion[] = texto ? JSON.parse(texto) : [];

            posiciones.push(nuevaPosicion);

            await AsyncStorage.setItem('historial', JSON.stringify(posiciones));

            setMensaje(
                `Posición guardada: ${nuevaPosicion.latitud}, ${nuevaPosicion.longitud}`
            );
        } catch {
            setMensaje('No se pudo obtener o guardar la ubicación.');
        }
    }

    async function mostrarHistorial() {
        try {
            const texto = await AsyncStorage.getItem('historial');
            const posiciones: Posicion[] = texto ? JSON.parse(texto) : [];

            setHistorial(posiciones);
            setMensaje(
                posiciones.length === 0
                    ? 'Todavía no hay ubicaciones guardadas.'
                    : 'Historial de ubicaciones:'
            );
        } catch {
            setMensaje('No se pudo recuperar el historial.');
        }
    }

    return (
        <ScrollView contentContainerStyle={styles.contenedor}>
            <Text style={styles.titulo}>Historial de ubicaciones</Text>

            <Button
                title="Obtener ubicación"
                onPress={obtenerUbicacion}
            />

            <View style={styles.separacion} />

            <Button
                title="Historial"
                onPress={mostrarHistorial}
            />

            {mensaje !== '' && (
                <Text style={styles.mensaje}>{mensaje}</Text>
            )}

            {historial.map((posicion, index) => (
                <View key={posicion.timestamp} style={styles.tarjeta}>
                    <Text style={styles.subtitulo}>
                        Posición {index + 1}
                    </Text>
                    <Text>Latitud: {posicion.latitud}</Text>
                    <Text>Longitud: {posicion.longitud}</Text>
                    <Text>
                        Fecha: {new Date(posicion.timestamp).toLocaleString()}
                    </Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flexGrow: 1,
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
        marginVertical: 20,
    },
    tarjeta: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
        gap: 5,
    },
    subtitulo: {
        fontWeight: 'bold',
        fontSize: 16,
    },
});

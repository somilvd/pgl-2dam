import { useEffect, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Alert,
} from 'react-native';
import {
    prepararBaseDatos,
    guardarPersona,
} from '../api/personas';

export default function Practica32Screen() {
    const [nombre, setNombre] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [edad, setEdad] = useState('');

    useEffect(() => {
        prepararBaseDatos();
    }, []);

    async function altaPersona() {
        if (!nombre.trim() || !apellidos.trim() || !edad.trim()) {
            Alert.alert('Error', 'Completa todos los campos.');
            return;
        }

        if (isNaN(Number(edad)) || Number(edad) <= 0) {
            Alert.alert('Error', 'Introduce una edad válida.');
            return;
        }

        try {
            await guardarPersona(
                nombre.trim(),
                apellidos.trim(),
                Number(edad)
            );

            Alert.alert('Correcto', 'Persona guardada correctamente.');

            setNombre('');
            setApellidos('');
            setEdad('');
        } catch {
            Alert.alert('Error', 'No se pudo guardar la persona.');
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Alta de personas</Text>

            <Text style={styles.etiqueta}>Nombre</Text>
            <TextInput
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
                placeholder="Introduce el nombre"
            />

            <Text style={styles.etiqueta}>Apellidos</Text>
            <TextInput
                style={styles.input}
                value={apellidos}
                onChangeText={setApellidos}
                placeholder="Introduce los apellidos"
            />

            <Text style={styles.etiqueta}>Edad</Text>
            <TextInput
                style={styles.input}
                value={edad}
                onChangeText={setEdad}
                placeholder="Introduce la edad"
                keyboardType="numeric"
            />

            <Button
                title="Guardar persona"
                onPress={altaPersona}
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
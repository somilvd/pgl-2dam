import { useEffect, useState } from 'react';
import {
    View,
    Text,
    Button,
    StyleSheet,
    Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

import {
    prepararBaseDatosPropietarios,
    obtenerPropietarios,
    obtenerCasas,
    asignarCasaAPropietario,
    Propietario,
    Casa,
} from '../../api/propietarios';

export default function AsignarCasasScreen() {
    const [propietarios, setPropietarios] = useState<Propietario[]>([]);
    const [casas, setCasas] = useState<Casa[]>([]);

    const [propietarioId, setPropietarioId] = useState<number | null>(null);
    const [codigoCasa, setCodigoCasa] = useState<string | null>(null);

    async function cargarDatos() {
        await prepararBaseDatosPropietarios();

        const listaPropietarios = await obtenerPropietarios();
        const listaCasas = await obtenerCasas();

        setPropietarios(listaPropietarios);
        setCasas(listaCasas);

        if (listaPropietarios.length > 0) {
            setPropietarioId(listaPropietarios[0].id);
        }

        if (listaCasas.length > 0) {
            setCodigoCasa(listaCasas[0].codigo_casa);
        }
    }

    useEffect(() => {
        cargarDatos();
    }, []);

    async function asignarCasa() {
        if (propietarioId === null || codigoCasa === null) {
            Alert.alert(
                'Error',
                'Primero debes añadir al menos un propietario y una casa'
            );
            return;
        }

        try {
            await asignarCasaAPropietario(propietarioId, codigoCasa);

            Alert.alert('Correcto', 'Casa asignada al propietario');
        } catch (error) {
            Alert.alert(
                'Error',
                'No se pudo asignar la casa. Puede que ya esté asignada a este propietario.'
            );
            console.log(error);
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Asignar casas</Text>

            <Text style={styles.etiqueta}>Selecciona un propietario:</Text>

            <Picker
                selectedValue={propietarioId}
                onValueChange={(valor) => setPropietarioId(valor)}
                style={styles.picker}
            >
                <Picker.Item label="Selecciona un propietario" value={null} />

                {propietarios.map((propietario) => (
                    <Picker.Item
                        key={propietario.id}
                        label={propietario.nombre}
                        value={propietario.id}
                    />
                ))}
            </Picker>

            <Text style={styles.etiqueta}>Selecciona una casa:</Text>

            <Picker
                selectedValue={codigoCasa}
                onValueChange={(valor) => setCodigoCasa(valor)}
                style={styles.picker}
            >
                <Picker.Item label="Selecciona una casa" value={null} />

                {casas.map((casa) => (
                    <Picker.Item
                        key={casa.codigo_casa}
                        label={`${casa.codigo_casa} - ${casa.direccion}`}
                        value={casa.codigo_casa}
                    />
                ))}
            </Picker>

            <Button
                title="Asignar casa"
                onPress={asignarCasa}
            />

            <Button
                title="Actualizar listas"
                onPress={cargarDatos}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        gap: 15,
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    etiqueta: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    picker: {
        borderWidth: 1,
        borderColor: '#999',
    },
});
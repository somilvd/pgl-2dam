import { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
} from 'react-native';

import {
    prepararBaseDatosPropietarios,
    obtenerPropietariosConCasas,
    PropietarioConCasa,
} from '../../api/propietarios';

export default function ConsultarPropietariosScreen() {
    const [propietarios, setPropietarios] = useState<PropietarioConCasa[]>([]);

    async function cargarPropietarios() {
        await prepararBaseDatosPropietarios();

        const datos = await obtenerPropietariosConCasas();

        setPropietarios(datos);
    }

    useEffect(() => {
        cargarPropietarios();
    }, []);

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Propietarios y sus casas</Text>

            <FlatList
                data={propietarios}
                keyExtractor={(item) =>
                    `${item.id}-${item.codigo_casa ?? 'sin-casa'}`
                }
                ListEmptyComponent={
                    <Text>No hay propietarios registrados.</Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        <Text style={styles.nombre}>
                            Propietario: {item.nombre}
                        </Text>

                        {item.codigo_casa !== null ? (
                            <Text style={styles.informacion}>
                                {JSON.stringify({
                                    codigo_casa: item.codigo_casa,
                                    direccion: item.direccion,
                                }, null, 2)}
                            </Text>
                        ) : (
                            <Text style={styles.informacion}>
                                Este propietario no tiene casas asignadas.
                            </Text>
                        )}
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
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    tarjeta: {
        padding: 15,
        borderWidth: 1,
        borderColor: '#999',
        borderRadius: 8,
        marginBottom: 12,
        gap: 10,
    },
    nombre: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    informacion: {
        fontSize: 14,
    },
});
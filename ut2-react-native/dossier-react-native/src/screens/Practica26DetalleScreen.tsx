import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MASCOTAS } from '../constants/mascotas';
import { MascotaDetalle } from '../components/MascotaDetalle';

export default function Practica26DetalleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const mascota = MASCOTAS.find((m) => m.id === id);

  if (!mascota) {
    return (
      <View style={styles.centrado}>
        <Text>Mascota no encontrada</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MascotaDetalle mascota={mascota} />

      <Pressable style={styles.botonVolver} onPress={() => router.back()}>
        <Text style={styles.textoBoton}>VOLVER AL LISTADO</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'space-between' },
  centrado: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  botonVolver: {
    backgroundColor: '#607D8B',
    padding: 15,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBoton: { color: '#fff', fontWeight: 'bold' },
});

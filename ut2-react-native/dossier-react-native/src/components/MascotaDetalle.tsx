import { Image, StyleSheet, Text, View } from 'react-native';
import { Mascota } from '../constants/mascotas';

export function MascotaDetalle({ mascota }: { mascota: Mascota }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: mascota.imagen }} style={styles.foto} />
      <Text style={styles.nombre}>{mascota.nombre}</Text>
      <Text style={styles.dato}>Raza: {mascota.raza}</Text>
      <Text style={styles.dato}>Edad: {mascota.edad}</Text>
      <Text style={styles.descripcion}>{mascota.descripcion}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 20 },
  foto: { width: 180, height: 180, borderRadius: 90, marginBottom: 16 },
  nombre: { fontSize: 24, fontWeight: 'bold', color: '#263238', marginBottom: 8 },
  dato: { fontSize: 16, color: '#546E7A', marginBottom: 4 },
  descripcion: {
    fontSize: 15,
    color: '#37474F',
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 22,
  },
});

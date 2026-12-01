import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Mascota } from '../constants/mascotas';

interface Props {
  mascota: Mascota;
  onPress: () => void;
}

export function MascotaCard({ mascota, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: mascota.imagen }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.nombre}>{mascota.nombre}</Text>
        <Text style={styles.subtitulo}>{mascota.raza} · {mascota.edad}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
  },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 14 },
  info: { flex: 1 },
  nombre: { fontSize: 17, fontWeight: 'bold', color: '#263238' },
  subtitulo: { fontSize: 14, color: '#607D8B', marginTop: 2 },
});

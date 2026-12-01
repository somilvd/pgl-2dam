import { FlatList, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MASCOTAS } from '../constants/mascotas';
import { MascotaCard } from '../components/MascotaCard';

interface Props {
  tipo: 'gato' | 'perro';
}

export default function Practica26ListaScreen({ tipo }: Props) {
  const router = useRouter();
  const listaFiltrada = MASCOTAS.filter((m) => m.tipo === tipo);

  return (
    <View style={styles.container}>
      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 14 }}
        renderItem={({ item }) => (
          <MascotaCard
            mascota={item}
            onPress={() => router.push(`/drawer/p26/${item.id}`)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7F8' },
});

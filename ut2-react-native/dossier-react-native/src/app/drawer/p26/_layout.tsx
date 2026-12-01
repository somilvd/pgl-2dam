import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import { usePathname, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

function CustomDrawerContent() {
    const router = useRouter();
    const pathname = usePathname();

    const esGatos = pathname === '/drawer/p26' || pathname === '/drawer/p26/index';
    const esPerros = pathname === '/drawer/p26/perros';

    return (
        <ScrollView contentContainerStyle={styles.drawerContainer}>
            <View style={styles.headerDrawer}>
                <Image
                    source={{ uri: 'https://placekitten.com' }}
                    style={styles.logo}
                />
                <Text style={styles.tituloDrawer}>Mascotas</Text>
            </View>

            <Pressable
                style={[styles.item, esGatos && styles.itemActivo]}
                onPress={() => router.replace('/drawer/p26')}
            >
                <MaterialCommunityIcons
                    name="cat"
                    size={24}
                    color={esGatos ? '#2196F3' : '#546E7A'}
                />
                <Text style={[styles.itemTexto, esGatos && styles.itemTextoActivo]}>
                    Gatos
                </Text>
            </Pressable>

            <Pressable
                style={[styles.item, esPerros && styles.itemActivo]}
                onPress={() => router.replace('/drawer/p26/perros')}
            >
                <MaterialCommunityIcons
                    name="dog"
                    size={24}
                    color={esPerros ? '#2196F3' : '#546E7A'}
                />
                <Text style={[styles.itemTexto, esPerros && styles.itemTextoActivo]}>
                    Perros
                </Text>
            </Pressable>
        </ScrollView>
    );
}

export default function P26Layout() {
    return (
        <Drawer drawerContent={() => <CustomDrawerContent />}>
            <Drawer.Screen name="index" options={{ title: 'Gatos' }} />
            <Drawer.Screen name="perros" options={{ title: 'Perros' }} />
            <Drawer.Screen name="[id]" options={{ title: 'Ficha de Mascota' }} />
        </Drawer>
    );
}

const styles = StyleSheet.create({
    drawerContainer: { paddingTop: 40, paddingHorizontal: 12 },
    headerDrawer: {
        alignItems: 'center',
        paddingVertical: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#ECEFF1',
        marginBottom: 12,
    },
    logo: { width: 90, height: 90, borderRadius: 45, marginBottom: 10 },
    tituloDrawer: { fontSize: 16, fontWeight: '600', color: '#455A64' },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderRadius: 8,
        gap: 14,
        marginBottom: 4,
    },
    itemActivo: { backgroundColor: '#E3F2FD' },
    itemTexto: { fontSize: 15, fontWeight: '500', color: '#455A64' },
    itemTextoActivo: { color: '#2196F3', fontWeight: 'bold' },
});

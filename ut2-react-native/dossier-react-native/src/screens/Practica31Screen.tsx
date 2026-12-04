import { useEffect, useState } from 'react';
import {
    View,
    Text,
    Button,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { obtenerNoticias, Noticia } from '../api/noticias';

export default function Practica31Screen() {
    const [noticias, setNoticias] = useState<Noticia[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [url, setUrl] = useState('');

    useEffect(() => {
        cargarNoticias();
    }, []);

    async function cargarNoticias() {
        try {
            setCargando(true);
            setError('');

            const datos = await obtenerNoticias();
            setNoticias(datos);
        } catch {
            setError('No se pudieron cargar las noticias.');
        } finally {
            setCargando(false);
        }
    }

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Contenido web y noticias</Text>

            <Button
                title="Cargar página web"
                onPress={() => setUrl('https://www.bbc.com/mundo')}
            />

            <View style={styles.separacion} />

            {url !== '' ? (
                <>
                    <Button
                        title="Volver a las noticias"
                        onPress={() => setUrl('')}
                    />

                    <WebView
                        source={{ uri: url }}
                        style={styles.webview}
                    />
                </>
            ) : (
                <>
                    <Text style={styles.subtitulo}>Últimas noticias</Text>

                    {cargando ? (
                        <ActivityIndicator size="large" />
                    ) : error !== '' ? (
                        <>
                            <Text style={styles.error}>{error}</Text>
                            <Button
                                title="Reintentar"
                                onPress={cargarNoticias}
                            />
                        </>
                    ) : (
                        <FlatList
                            data={noticias}
                            keyExtractor={(item, index) => `${item.link}-${index}`}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.tarjeta}
                                    onPress={() => setUrl(item.link)}
                                >
                                    <Text style={styles.tituloNoticia}>
                                        {item.title}
                                    </Text>
                                    <Text style={styles.enlace}>
                                        Abrir noticia
                                    </Text>
                                </TouchableOpacity>
                            )}
                        />
                    )}
                </>
            )}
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
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    subtitulo: {
        fontSize: 18,
        fontWeight: 'bold',
        marginVertical: 15,
    },
    separacion: {
        height: 15,
    },
    tarjeta: {
        padding: 15,
        marginBottom: 10,
        backgroundColor: '#eee',
        borderRadius: 8,
    },
    tituloNoticia: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    enlace: {
        color: 'blue',
        marginTop: 8,
    },
    error: {
        color: 'red',
        marginBottom: 10,
    },
    webview: {
        flex: 1,
        marginTop: 10,
    },
});
import { XMLParser } from 'fast-xml-parser';

const URL_RSS = 'https://feeds.bbci.co.uk/mundo/rss.xml';

export type Noticia = {
    title: string;
    link: string;
};

export async function obtenerNoticias(): Promise<Noticia[]> {
    const respuesta = await fetch(URL_RSS);

    if (!respuesta.ok) {
        throw new Error('No se pudieron cargar las noticias.');
    }

    const xml = await respuesta.text();

    const parser = new XMLParser();
    const datos = parser.parse(xml);

    const elementos = datos.rss.channel.item;

    const lista = Array.isArray(elementos)
        ? elementos
        : [elementos];

    return lista.map((noticia: any) => ({
        title: noticia.title,
        link: noticia.link,
    }));
}
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('tienda.db');

export type Categoria = {
    id: number;
    nombre: string;
};

export async function prepararCategorias() {
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS categorias (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL
        );
    `);
}

export async function guardarCategoria(nombre: string) {
    await db.runAsync(
        'INSERT INTO categorias (nombre) VALUES (?)',
        nombre
    );
}

export async function obtenerCategorias(): Promise<Categoria[]> {
    return await db.getAllAsync<Categoria>(
        'SELECT * FROM categorias ORDER BY nombre ASC'
    );
}
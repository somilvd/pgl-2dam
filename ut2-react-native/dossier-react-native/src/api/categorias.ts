import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('tienda.db');

export type Categoria = {
    id: number;
    nombre: string;
};

export type CategoriaConProductos = {
    id: number;
    nombre: string;
    producto_id: number | null;
    producto_nombre: string | null;
    precio: number | null;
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

export async function obtenerCategoriasConProductos(): Promise<CategoriaConProductos[]> {
    return await db.getAllAsync<CategoriaConProductos>(`
        SELECT
            c.id,
            c.nombre,
            p.id AS producto_id,
            p.nombre AS producto_nombre,
            p.precio
        FROM categorias AS c
        LEFT JOIN productos AS p ON c.id = p.categoria_id
        ORDER BY c.nombre, p.nombre;
    `);
}

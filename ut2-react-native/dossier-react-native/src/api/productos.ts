
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('tienda.db');

export type Producto = {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    retirado: number;
};

export async function prepararBaseDatos() {
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS productos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            precio REAL NOT NULL,
            stock INTEGER NOT NULL DEFAULT 0,
            descontinuado INTEGER NOT NULL DEFAULT 0
        );
    `);
}

export async function guardarProducto(
    nombre: string,
    precio: number,
    stock: number,
    descontinuado: number
) {
    await db.runAsync(
        `INSERT INTO productos (nombre, precio, stock, descontinuado)
         VALUES (?, ?, ?, ?)`,
        nombre,
        precio,
        stock,
        descontinuado
    );
}

export async function obtenerProductos(
    nombre: string,
    precioMin: string,
    precioMax: string,
    ordenar: boolean
): Promise<Producto[]> {
    let sql = 'SELECT * FROM productos WHERE nombre LIKE ?';
    const parametros: (string | number)[] = [`%${nombre}%`];

    if (precioMin !== '') {
        sql += ' AND precio >= ?';
        parametros.push(Number(precioMin));
    }

    if (precioMax !== '') {
        sql += ' AND precio <= ?';
        parametros.push(Number(precioMax));
    }

    if (ordenar) {
        sql += ' ORDER BY nombre ASC';
    } else {
        sql += ' ORDER BY id DESC';
    }

    return await db.getAllAsync<Producto>(sql, ...parametros);
}

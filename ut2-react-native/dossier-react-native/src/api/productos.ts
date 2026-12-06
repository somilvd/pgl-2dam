
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('tienda.db');

export type Producto = {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    retirado: number;
    categoria_id: number | null;
    categoria: string | null;
};

export async function prepararBaseDatos() {
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS productos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            precio REAL NOT NULL,
            stock INTEGER NOT NULL DEFAULT 0,
            retirado INTEGER NOT NULL DEFAULT 0
        );
    `);

    const columnas = await db.getAllAsync<{ name: string }>(
        'PRAGMA table_info(productos)'
    );

    console.log('Columnas de productos:', columnas);

    if (!columnas.some((columna) => columna.name === 'retirado')) {
        await db.execAsync(`
            ALTER TABLE productos
            ADD COLUMN retirado INTEGER NOT NULL DEFAULT 0;
        `);
    }

    const columnasActualizadas = await db.getAllAsync<{ name: string }>(
        'PRAGMA table_info(productos)'
    );

    if (!columnasActualizadas.some((columna) => columna.name === 'categoria_id')) {
        await db.execAsync(`
            ALTER TABLE productos
            ADD COLUMN categoria_id INTEGER REFERENCES categorias(id);
        `);
    }
}

export async function guardarProducto(
    nombre: string,
    precio: number,
    stock: number,
    retirado: number,
    categoriaId: number
) {
    await db.runAsync(
        `INSERT INTO productos (nombre, precio, stock, retirado, categoria_id)
         VALUES (?, ?, ?, ?, ?)`,
        nombre,
        precio,
        stock,
        retirado,
        categoriaId
    );
}

export async function obtenerProductos(
    nombre: string,
    precioMin: string,
    precioMax: string,
    ordenar: boolean
): Promise<Producto[]> {
    let sql = `
        SELECT p.*, c.nombre AS categoria
        FROM productos AS p
        LEFT JOIN categorias AS c ON c.id = p.categoria_id
        WHERE p.nombre LIKE ?
    `;

    const parametros: (string | number)[] = [`%${nombre}%`];

    if (precioMin !== '') {
        sql += ' AND p.precio >= ?';
        parametros.push(Number(precioMin));
    }

    if (precioMax !== '') {
        sql += ' AND p.precio <= ?';
        parametros.push(Number(precioMax));
    }

    if (ordenar) {
        sql += ' ORDER BY p.nombre ASC';
    } else {
        sql += ' ORDER BY p.id DESC';
    }

    return await db.getAllAsync<Producto>(sql, ...parametros);
}

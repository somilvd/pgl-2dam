import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('propietarios.db');

export type Propietario = {
    id: number;
    nombre: string;
};

export type Casa = {
    codigo_casa: string;
    direccion: string;
};

export type PropietarioConCasa = {
    id: number;
    nombre: string;
    codigo_casa: string | null;
    direccion: string | null;
};

export async function prepararBaseDatosPropietarios() {
    await db.execAsync('PRAGMA foreign_keys = ON;');

    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS propietarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS casas (
            codigo_casa TEXT PRIMARY KEY,
            direccion TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS propietarios_casas (
            propietario_id INTEGER NOT NULL,
            codigo_casa TEXT NOT NULL,
            PRIMARY KEY (propietario_id, codigo_casa),
            FOREIGN KEY (propietario_id) REFERENCES propietarios(id),
            FOREIGN KEY (codigo_casa) REFERENCES casas(codigo_casa)
        );
    `);
}

export async function guardarPropietario(nombre: string) {
    await db.runAsync(
        'INSERT INTO propietarios (nombre) VALUES (?)',
        nombre
    );
}

export async function obtenerPropietarios(): Promise<Propietario[]> {
    return await db.getAllAsync<Propietario>(
        'SELECT * FROM propietarios ORDER BY nombre ASC'
    );
}

export async function guardarCasa(
    codigoCasa: string,
    direccion: string
) {
    await db.runAsync(
        `INSERT INTO casas (codigo_casa, direccion)
         VALUES (?, ?)`,
        codigoCasa,
        direccion
    );
}

export async function obtenerCasas(): Promise<Casa[]> {
    return await db.getAllAsync<Casa>(
        'SELECT * FROM casas ORDER BY direccion ASC'
    );
}

export async function asignarCasaAPropietario(
    propietarioId: number,
    codigoCasa: string
) {
    await db.runAsync(
        `INSERT INTO propietarios_casas (propietario_id, codigo_casa)
         VALUES (?, ?)`,
        propietarioId,
        codigoCasa
    );
}

export async function obtenerPropietariosConCasas(): Promise<PropietarioConCasa[]> {
    return await db.getAllAsync<PropietarioConCasa>(`
        SELECT
            p.id,
            p.nombre,
            c.codigo_casa,
            c.direccion
        FROM propietarios AS p
        LEFT JOIN propietarios_casas AS pc
            ON p.id = pc.propietario_id
        LEFT JOIN casas AS c
            ON pc.codigo_casa = c.codigo_casa
        ORDER BY p.nombre ASC, c.direccion ASC;
    `);
}

export async function eliminarAsociacion(
    propietarioId: number,
    codigoCasa: string
) {
    await db.runAsync(
        `DELETE FROM propietarios_casas
         WHERE propietario_id = ? AND codigo_casa = ?`,
        propietarioId,
        codigoCasa
    );
}

export type CasaNueva = {
    codigo_casa: string;
    direccion: string;
};

export async function guardarVariasCasas(casasNuevas: CasaNueva[]) {
    await db.withExclusiveTransactionAsync(async (tx) => {
        for (const casa of casasNuevas) {
            await tx.runAsync(
                `INSERT INTO casas (codigo_casa, direccion)
                 VALUES (?, ?)`,
                casa.codigo_casa,
                casa.direccion
            );
        }
    });
}
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('personas.db');

export async function prepararBaseDatos() {
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS personas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            apellidos TEXT NOT NULL,
            edad INTEGER NOT NULL
        );
    `);
}

export async function guardarPersona(
    nombre: string,
    apellidos: string,
    edad: number
) {
    await db.runAsync(
        'INSERT INTO personas (nombre, apellidos, edad) VALUES (?, ?, ?)',
        nombre,
        apellidos,
        edad
    );
}

export type Persona = {
    id: number;
    nombre: string;
    apellidos: string;
    edad: number;
};

export async function obtenerPersonas(): Promise<Persona[]> {
    return await db.getAllAsync<Persona>(
        'SELECT * FROM personas ORDER BY id DESC'
    );
}
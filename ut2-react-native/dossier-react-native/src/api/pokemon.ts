const URL_API = 'https://pokeapi.co/api/v2/pokemon';

export type Pokemon = {
    id: number;
    name: string;
    sprites: {
        front_default: string | null;
    };
    height: number;
    weight: number;
    types: {
        type: {
            name: string;
        };
    }[];
};

type RespuestaPokemon = {
    results: {
        name: string;
        url: string;
    }[];
};

export async function obtenerPokemons(): Promise<Pokemon[]> {
    const respuesta = await fetch(`${URL_API}?limit=151`);

    if (!respuesta.ok) {
        throw new Error('No se pudieron cargar los Pokémon');
    }

    const datos: RespuestaPokemon = await respuesta.json();

    return Promise.all(
        datos.results.map(async (pokemon) => {
            const respuesta = await fetch(pokemon.url);

            if (!respuesta.ok) {
                throw new Error('No se pudieron obtener los datos');
            }

            return respuesta.json();
        })
    );
}

export async function obtenerPokemon(nombre: string): Promise<Pokemon> {
    const respuesta = await fetch(`${URL_API}/${nombre.toLowerCase()}`);

    if (!respuesta.ok) {
        throw new Error('No se pudo encontrar el Pokémon');
    }

    return respuesta.json();
}

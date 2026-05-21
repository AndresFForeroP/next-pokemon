import { PokemonGrid, Pokemonsresponsive, SimplePokemon } from "@/pokemons";
import { cacheLife } from "next/cache";


export const metadata = {
 title: '151 Pokemons',
 description: '151 Pokemons',
};

const getPokemons = async( limit= 20, offset = 0 ):Promise<SimplePokemon[]> => {
    const data:Pokemonsresponsive = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`)
    .then(res => res.json());

    const pokemons = data.results.map (pokemon => ({
      id: pokemon.url.split('/').at(-2)!,
      name: pokemon.name,
    }))
    // throw new Error("error");
    return pokemons
}



export default async function PokemonPage() {
  "use cache";
  cacheLife({
    stale: 3600,
    revalidate: 7200,
    expire: 86400,
  })
    const pokemons = await getPokemons(151);
  return (
    <div className="flex flex-col">
      <span className="text-5xl my-2">LIstado de Pokemons <small>estatico</small> </span>

      <PokemonGrid pokemons={pokemons}/>

    </div>
  );
}
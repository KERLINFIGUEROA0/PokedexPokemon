export interface PokemonAPI {
  name: string;
  url: string;
}

export interface PokemonData {
  id: number;
  name: string;
  weight: number;
  sprites: {
    front_default: string;
  };
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
}

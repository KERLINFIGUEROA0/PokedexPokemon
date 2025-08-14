import axios from 'axios';
import  type { PokemonAPI, PokemonData } from '../types/Pokemon';

export const getFirst100Pokemons = async (): Promise<PokemonAPI[]> => {
  const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=1000');
  return response.data.results;
};

export const getPokemonDetails = async (url: string): Promise<PokemonData> => {
  const response = await axios.get(url);
  return response.data;
};

import axios from 'axios';

const BACKEND_URL = 'http://localhost:3000/api/pokemon'; 

export const pokemonEstado = async (no: number) => {
  const response = await axios.get(`${BACKEND_URL}/checkstatus/${no}`);
  return response.data;
};

export const capturarPokemon = async (pokemon: { name: string; no: number }) => {
  try {
    const response = await axios.post(BACKEND_URL, pokemon);
    return response.data;
  } catch (error: any) {
    throw error.response.data.message;
  }
};

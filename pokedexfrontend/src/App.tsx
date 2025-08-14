import React, { useEffect, useState } from 'react';
import { getFirst100Pokemons, getPokemonDetails } from './services/pokemonApi';
import type { PokemonData, PokemonAPI } from './types/Pokemon';
import PokemonCard from './src/PokemonCard';
import PokemonModal from './src/pokemonModal';

const App: React.FC = () => {
  const [pokemonList, setPokemonList] = useState<PokemonData[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonData | null>(null);

  useEffect(() => {
    const fetchPokemons = async () => {
      const results: PokemonAPI[] = await getFirst100Pokemons();
      const detailedList: PokemonData[] = await Promise.all(
        results.map((p) => getPokemonDetails(p.url))
      );
      setPokemonList(detailedList);
    };

    fetchPokemons();
  }, []);

  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {pokemonList.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onClick={setSelectedPokemon}
          />
        ))}
      </div>
      <PokemonModal pokemon={selectedPokemon} onClose={() => setSelectedPokemon(null)} />
    </>
  );
};

export default App;

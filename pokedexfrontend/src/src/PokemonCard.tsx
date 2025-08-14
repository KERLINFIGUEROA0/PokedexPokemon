import React, { useEffect, useState } from 'react';
import type{ PokemonData } from '../types/Pokemon';
import { pokemonEstado, capturarPokemon } from '../services/backendApi';

interface Props {
  pokemon: PokemonData;
  onClick: (pokemon: PokemonData) => void;
}

const PokemonCard: React.FC<Props> = ({ pokemon, onClick }) => {
  const [captured, setCaptured] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const fetchStatus = async () => {
      const result = await pokemonEstado(pokemon.id);
      if (result.status === 'Capturado') {
        setCaptured(true);
        setStatus('Capturado');
      }
    };
    fetchStatus();
  }, [pokemon.id]);

  const handleCapture = async () => {
    if (captured) {
      alert('Este Pokémon ya está capturado.');
      return;
    }

    try {
      await capturarPokemon({ name: pokemon.name, no: pokemon.id });
      setCaptured(true);
      setStatus('Capturado');
      alert('¡Pokémon capturado!');
    } catch (error) {
      alert(error);
    }
  };
return (
    <div
      onClick={() => onClick(pokemon)}
      style={{
        cursor: 'pointer',
        padding: '30px',
        margin: '30px',
        borderRadius: '20px',
        backgroundColor: captured ? '#4cd035ff' : '#afd83e77',
        width: '180px',
        textAlign: 'center',
      }}
    >
<h4>
  ({pokemon.id.toString().padStart(1,"0")}) {pokemon.name.toUpperCase()}
</h4>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <p>Estado: {status || 'No capturado'}</p>
      <button
        onClick={(e) => {
          e.stopPropagation(); 
          handleCapture();
        }}
        disabled={captured}
      >
        {captured ? 'Capturado' : 'Capturar'}
      </button>
    </div>
  );

};

export default PokemonCard;

 import React from 'react';
import type { PokemonData } from '../types/Pokemon';

interface Props {
  pokemon: PokemonData | null;
  onClose: () => void;
}

const PokemonModal: React.FC<Props> = ({ pokemon, onClose }) => {
  if (!pokemon) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw', height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        zIndex: 1000
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          width: '300px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{pokemon.name.toUpperCase()}</h2>
        <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        <p><strong>Peso:</strong> {pokemon.weight}</p>
        <p><strong>Tipos:</strong> {pokemon.types.map(t => t.type.name).join(', ')}</p>
        <p><strong>Habilidades:</strong> {pokemon.abilities.map(a => a.ability.name).join(', ')}</p>
        <p><strong>Estadísticas:</strong></p>
        <ul>
          {pokemon.stats.map(s => (
            <li key={s.stat.name}>
              {s.stat.name}: {s.base_stat}
            </li>
          ))}
        </ul>
        <button onClick={onClose}>Cerrar</button>
      </div>
    </div>
  );
};

export default PokemonModal;
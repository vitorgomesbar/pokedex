import { useEffect, useState } from 'react'
import styles from './PokemonCard.module.css'
import { Link } from 'react-router-dom'

type Pokemon = {
    url: string
}

type Props = {
    pokemon: Pokemon
}

export function PokemonCard({ pokemon }: Props) {
    const [pokemonData, setPokemonData] = useState<any>(null)

    useEffect(() => {
        async function getPokemon() {
            const response = await fetch(pokemon.url)
            const data = await response.json()
            setPokemonData(data)
        }
        getPokemon()
    }, [])

    if (!pokemonData) {
        return null
    }
    
    let pokemonId = '';

    if (pokemonData.id.toString().length === 1) {
        pokemonId = `N° 000${pokemonData.id}`
    } else if (pokemonData.id.toString().length === 2) {
        pokemonId = `N° 00${pokemonData.id}`
    } else if (pokemonData.id.toString().length === 3) {
        pokemonId = `N° 0${pokemonData.id}`
    } else {
        pokemonId = `N° ${pokemonData.id}`
    }
 
    return (
        <div className={styles.card}>
            <img src={pokemonData.sprites.front_default} alt={pokemonData.name} />
            <div className={styles.pokemonInfo}>
                <Link className={styles.name} to={`/pokemon/${pokemonData.id}`}>{pokemonData.name.charAt(0).toUpperCase() + pokemonData.name.slice(1)}</Link>
                <p className={pokemonData.types[0].type.name}>{pokemonData.types[0].type.name}</p>
                <p className={pokemonData.types[1]?.type.name}>{pokemonData.types[1]?.type.name}</p>
                <p id={styles.pokemonNumber}>{pokemonId}</p>
            </div>
        </div>
    )
}
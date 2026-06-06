import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Search } from "react-bootstrap-icons";

import { PokemonCard } from "../components/PokemonCard";
import { AnimatedText } from "../components/AnimatedText";

import styles from './Home.module.css'

type Pokemon = {
    name: string
    url: string
}

export function Home() {
    // Limite de pokémons mostrados na tela
    const [limite, setLimite] = useState(21)

    // Armazena toda a API da Pokédex
    const [pokedex, setPokedex] = useState<Pokemon[] | null>(null)

    // Pokémon/ID digitado pelo usuário na barra de pesquisa
    const [pokemonSearch, setPokemonSearch] = useState('')

    const navigate = useNavigate()

    // Sincroniza com a API (no momento em que a página abre) para acoplar os dados na variável 'pokedex'
    useEffect(() => {
        async function getPokedex() {
            const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1350')
            const data = await response.json()

            // Filtra o conteúdo da API para só permitir pokemons até o ID 1025, evitando armazenar também pokémons mega e variações regionais
            const dataFiltrada = data.results.filter((pokemon: Pokemon) => Number(pokemon.url.split('/').at(-2)) <= 1025)
            setPokedex(dataFiltrada)
        }
        getPokedex()
    }, [])

    // Botão 'Ver mais' no fim da página para adicionar mais 21 pokémons na tela
    function verMais() {
        setLimite(prev => prev + 21)
    }

    // Botão 'Ver menos' no fim da página para voltar a mostrar apenas 21 pokémons na tela
    function verMenos() {
        setLimite(21)
    }

    // Redireciona o usuário para a página do pokémon que ele pesquisou
    function pesquisarPokemon() {
        if (!pokedex) {
            return <div style={{height: '100vh'}}/>
        }
        
        // Filtra o que o usuário digitou para evitar erros de digitação como letras maiúsculas e espaços a mais
        const search = pokemonSearch.toLowerCase().trim()

        if (search === '') {
            return
        }

        // Verifica se o nome ou número do pokémon digitado pelo usuário está presente na Pokédex, se sim, o objeto pokémon é retornado
        const pokemonEncontrado = pokedex.find(pokemon => pokemon.name === search || pokemon.url.split('/').at(-2) === search)

        if (pokemonEncontrado) {
            navigate(`/pokemon/${pokemonEncontrado.url.split('/').at(-2)}`)
        } else {
            alert('Pokémon não encontrado!')
        }
    }

    return (
        <>
            <header>
                <div id={styles.title}>
                    <h1 id={styles.tituloHome}>Pokédex</h1>
                    <AnimatedText/>
                    <pre>© Desenvolvido por <a href="https://github.com/vitorgomesbar" target="_blank" rel="noreferrer">Vítor Barbosa</a> | 2026</pre>
                </div>

                <div id={styles.finder}>
                    <input type="search" id={styles.pokemonFinder} placeholder="Buscar Pokémon..." value={pokemonSearch} onChange={(e) => setPokemonSearch(e.target.value)} onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            pesquisarPokemon()
                        }
                    }} autoComplete="off"/>
                    <Search id={styles.pokemonFinderButton} size={50} onClick={pesquisarPokemon} style={{cursor: "pointer"}}/>
                </div>
            </header>

            {pokemonSearch.trim() !== '' && (
                <>
                    <h2 className={styles.subTituloHome}>Pokémons com: <i>"{pokemonSearch.toLowerCase().trim()}"</i></h2>
                    <div className={styles.pokedex}>
                        {
                            pokedex?.filter(pokemon => pokemon.name.includes(pokemonSearch.toLowerCase().trim()) || pokemon.url.split('/').at(-2) === pokemonSearch.toLowerCase().trim())?.map(pokemon => (<PokemonCard key={pokemon.name} pokemon={pokemon}/>))
                        }
                    </div>
                </>
            )}

            <h2 className={styles.subTituloHome}>Pokémons</h2>

            <div className={styles.pokedex}>
                {
                    pokedex?.slice(0, limite)?.map(pokemon => (<PokemonCard key={pokemon.name} pokemon={pokemon}/>))
                }
            </div>

            <div id={styles.divBotao}>
                <button id={styles.verMais} onClick={verMais}>Ver mais</button>
                <button id={styles.verMenos} onClick={verMenos}>Ver menos</button>
            </div>
        </>
    )
}
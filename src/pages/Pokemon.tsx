import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

import { CaretLeftFill, QuestionCircleFill } from "react-bootstrap-icons"
import { GenderMale } from "react-bootstrap-icons"
import { GenderFemale } from "react-bootstrap-icons"
import { QuestionLg } from "react-bootstrap-icons"
import { X } from "react-bootstrap-icons"

import styles from './Pokemon.module.css'

type Pokemon = {
    name: string
    id: number
    height: number
    weight: number

    sprites: {
        other: {
            ['official-artwork']: {
                front_default: string
            }
        }
    }

    types: [
        {
            type: {
                name: string
            }
        },
        {
            type: {
                name: string
            }
        }
    ]

    abilities: [
        {
            ability: {
                name: string
                url: string
            }
        },
        {
            ability: {
                name: string
                url: string
            }
        }
    ]

    stats: [
        {
            stat: {
                name: string
            }
            base_stat: number
        }
    ]
}

type PokemonFlavor = {
    gender_rate: number

    flavor_text_entries: [
        {
            flavor_text: string

            language: {
                name: string
            }
        }
    ]
}

export function PokemonPage() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [pokemon, setPokemon] = useState<Pokemon | null>(null)
    const [flavor, setFlavor] = useState<PokemonFlavor | null>(null)

    useEffect(() => {
        async function getPokemon() {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`)
            const data = await response.json()
            setPokemon(data)
        }
        getPokemon()

        async function getFlavor() {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}/`)
            const data = await response.json()
            setFlavor(data)
        }
        getFlavor()
    }, [])

    const [mostrarHabilidades, setMostrarHabilidades] = useState(false)
    const [habilidadeAtivaTitle, setHabilidadeAtivaTitle] = useState("")
    const [habilidadeAtivatext, setHabilidadeAtivaText] = useState("")

    function mostrarHabilidade(n: number) {
        if (!pokemon) return

        async function getHabilidade() {
            if (!pokemon) return

            const response = await fetch(pokemon.abilities[n].ability.url)
            const data = await response.json()
            const habilidadeFlavor = data.flavor_text_entries.find((flavor: any) => flavor.language.name === "en")
            setHabilidadeAtivaText(habilidadeFlavor.flavor_text)
        }
        getHabilidade()

        setMostrarHabilidades(true)
        setHabilidadeAtivaTitle(pokemon.abilities[n].ability.name.replaceAll("-", " ").split(" ").map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1)).join(" "))

    }

    function esconderHabilidade() {
        setMostrarHabilidades(false)
    }

    if (!pokemon || !flavor) {
        return <div style={{height: '100vh'}}/>
    }

    const englishFlavor = flavor.flavor_text_entries.find(flavor => flavor.language.name === "en")

    return (
        <>
            <nav>
                <CaretLeftFill id={styles.voltarHome} size={50} onClick={() => navigate(-1)} style={{cursor: "pointer"}}/>  
            </nav>
            <main id={styles.main}>
                <section id={styles.pokemonCard}>
                    <div id={styles.pokemonCardDivUm}>
                        <h2 id={styles.pokemonId}>{pokemon.id}</h2>
                        <img id={styles.pokemonImage} src={pokemon.sprites.other["official-artwork"].front_default} alt={pokemon.name} />
                    </div>

                    <div id={styles.cardDivDoisPai}>
                        <div id={styles.pokemonCardDivDois} className={!mostrarHabilidades ? styles.visivel : styles.escondido}>
                            <article className={styles.articleH2}>
                                <h2 id={styles.pokemonName}>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
                                <h2>{pokemon.id}</h2>
                            </article>
                            <article className={styles.article}>
                                <p>Tipo</p>
                                <div id={styles.tipo}>
                                    <p className={pokemon.types[0].type.name}>{pokemon.types[0].type.name}</p>
                                    <p className={pokemon.types[1]?.type.name}>{pokemon.types[1]?.type.name}</p>
                                </div>
                            </article>
                            <article className={styles.article}>
                                <p>Habilidades</p>
                                <p>
                                    {pokemon.abilities[0].ability.name} <QuestionCircleFill onClick={() => mostrarHabilidade(0)} size={16} style={{cursor: "pointer"}}/> {pokemon.abilities[1] && "/"} {pokemon.abilities[1]?.ability.name} {pokemon.abilities[1] && <QuestionCircleFill onClick={() => mostrarHabilidade(1)} size={16} style={{cursor: "pointer"}}/>}
                                </p>
                            </article>
                        </div>

                        <div id={styles.pokemonCardDivDoisHabilidade} className={mostrarHabilidades ? styles.visivel : styles.escondido}>
                            <div id={styles.habilidadeFechar} onClick={esconderHabilidade}>
                                <X size={30}/>
                            </div>
                            <header id={styles.habilidadeHeader}>
                                <p>Informações da habilidade</p>
                            </header>
                            <section>
                                <h2>{habilidadeAtivaTitle}</h2>
                                <p>{habilidadeAtivatext}</p>
                            </section>
                        </div>
                    </div>

                </section>
                <section id={styles.pokemonStatus}>
                    {englishFlavor && <p id={styles.flavor}>{englishFlavor.flavor_text.replace("\f", " ")}</p>}
                    <article id={styles.status}>
                        <div>
                            <p className={styles.statusText}>Altura</p>
                            <p>{pokemon.height / 10} m</p>
                        </div>
                        <div>
                            <p className={styles.statusText}>Peso</p>
                            <p>{(pokemon.weight / 10).toFixed(1)} kg</p>
                        </div>
                        <div>
                            <p className={styles.statusText}>Sexo</p>
                            {flavor.gender_rate === -1 && <QuestionLg size={25}/>}
                            {flavor.gender_rate === 0 && <GenderMale size={25}/>}
                            {flavor.gender_rate > 0 && flavor.gender_rate < 8 && <p><GenderMale size={25}/> <GenderFemale size={25}/></p>}
                            {flavor.gender_rate === 8 && <GenderFemale size={25}/>}
                        </div>
                    </article>
                </section>
            </main>
        </>
    )
}
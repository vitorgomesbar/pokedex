import { TypeAnimation } from "react-type-animation";

import styles from './AnimatedText.module.css'

export function AnimatedText() {
    const texts = [
            "Bem-vindo ao mundo Pokémon.",             2000,
            "Existem muitos pokémons para descobrir.", 2000,
            "Cada pokémon possui habilidades únicas.", 2000,
            "Qual será seu parceiro?",                 2000,
            "Escolha seu inicial.",                    2000,
            "Complete sua Pokédex.",                   2000,
            "Treinadores em batalha.",                 2000,
            "Prepare suas Pokébolas.",                 2000,
            "Analisando tipos...",                     2000,
            "> Initializing Pokédex...",               2000,
            "> Connecting to Pokémon storage...",      2000,
            "Buscando pokémons...",                    2000,
            "> Loading species database...",           2000,
            "Escaneando espécies...",                  2000,
            "> Fetching evolution chains...",          2000,
            "Gotta catch 'em all!",                    2000,
            "Registrando dados...",                    2000,
            "Por que você ainda está lendo isso?",     5000
        ]

    return (
        <p id={styles.animatedText}>
            <TypeAnimation
                speed={50}
                sequence={texts}
                repeat={Infinity}
            />
        </p>
    )
}
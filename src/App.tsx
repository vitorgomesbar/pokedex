import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Home } from "./pages/Home";
import { PokemonPage } from "./pages/Pokemon";
import './index.css'

export function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={ <Home /> } />

        <Route path="/pokemon/:id" element={ <PokemonPage /> }/>
      </Routes>

    </BrowserRouter>
  )
}
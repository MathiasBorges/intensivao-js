import { useState } from "react"
import cafeIcon from "./assets/cafeIcon.png"
import "./App.css"
import { Navegacao } from "./Navegacao"
import { ItemCardapio } from "./itemCardapio"
import { pratosPrincipais,sobremesas,bebidas } from "./cardapio"

export function App(){
  const paginasMenu=[pratosPrincipais,sobremesas,bebidas];
  let [paginaAtual, atualizarPagina]=useState(0);
  
  return (
    <div>
      <header><img src={cafeIcon} alt="logo" className="logo"/><h1>Dev Restaurante</h1></header>
      <Navegacao atualizarPaginaRecurso={atualizarPagina}/>
      <div className="menu">
      {
        paginasMenu[paginaAtual].map(item => <ItemCardapio nome={item.nome} descricao={item.descricao} preco={item.preco} imagem={item.imagem}/>)
      }
      </div>
    </div>
  )
}

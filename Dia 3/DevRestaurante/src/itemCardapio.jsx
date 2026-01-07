import { enroladinhoMignon } from "./cardapio"

export function ItemCardapio(props){
    return(
        <div className="produto">
            <div className="infosProduto">
                <h2>{props.nome}</h2>
                <p>{props.preco}</p>
                <p>{props.descricao}</p>
            </div>
            <img className="imgProduto" src={props.imagem} alt="imagem do produto" />
        </div>
        
    )
}
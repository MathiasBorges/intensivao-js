let idInputSelecionado
let srcImagemPrincipal=document.querySelector("#imagem-visualizacao")
let srcImagemMini="";
let texto_nome=document.querySelector("#titulo-produto")
let texto_cor_selecionado=document.querySelector("#nome-cor-selecionada")

const azul_inverno={
    nome:"Azul-Inverno",
    pasta:"imagens-azul-inverno"
}

const verde_cipreste={
    nome:"Verde-Cipreste",
    pasta:"imagens-verde-cipreste"
}

const meia_noite={
    nome:"Meia-Noite",
    pasta:"imagens-meia-noite"
}

const estelar={
    nome:"Estelar",
    pasta:"imagens-estelar"
}

const rosa_claro={
    nome:"Rosa-Claro",
    pasta:"imagens-rosa-claro"
}

const opcoesCores=[verde_cipreste,azul_inverno,meia_noite,estelar,rosa_claro]

let inputsOpcaoCor=document.getElementsByName("opcao-cor")

function trocarCores(){
    for (var i = 0; i < inputsOpcaoCor.length; i++) {
        let listaInput = inputsOpcaoCor[i];
    
        listaInput.addEventListener("click", () => {
            idInputSelecionado = listaInput.id.charAt(0);

            for (let j = 0; j < 5; j++) {
                srcImagemPrincipal.src = `./imagens/opcoes-cores/${opcoesCores[idInputSelecionado].pasta}/imagem-1.jpeg`;
                srcImagemMini=srcImagemPrincipal.src
                texto_nome.textContent=`Pulseira loop esportiva ${opcoesCores[idInputSelecionado].nome} para caixa de ${trocarTamanho()} mm
                `
                texto_cor_selecionado.textContent=`Cor - ${opcoesCores[idInputSelecionado].nome}`

                srcImagemMini=opcoesCores[idInputSelecionado].pasta

                let miniatura1=document.getElementById("0-imagem-miniatura")
                miniatura1.src=`./imagens/opcoes-cores/${opcoesCores[idInputSelecionado].pasta}/imagem-0.jpeg`
                let miniatura2=document.getElementById("1-imagem-miniatura")
                miniatura2.src=`./imagens/opcoes-cores/${opcoesCores[idInputSelecionado].pasta}/imagem-1.jpeg`
                let miniatura3=document.getElementById("2-imagem-miniatura")
                miniatura3.src=`./imagens/opcoes-cores/${opcoesCores[idInputSelecionado].pasta}/imagem-2.jpeg`
                
            }
            
        });



    }
}

function trocarImagens(){
    let opcaoMiniImagemSelecionada=document.querySelector("[name='opcao-imagem']:checked")
    let id_opcaoImage=opcaoMiniImagemSelecionada.id.charAt(0);
    if (!srcImagemMini==""){
        srcImagemPrincipal.src=`imagens/opcoes-cores/${srcImagemMini}/imagem-${id_opcaoImage}.jpeg`
    }else{
        srcImagemPrincipal.src=`imagens/opcoes-cores/imagens-azul-inverno/imagem-${id_opcaoImage}.jpeg`
    }
}

function trocarTamanho(){
    let caixa_tamanhos=document.querySelector("[name='opcao-tamanho']:checked")
    let tamanhoSelelcionado=caixa_tamanhos.id.charAt(0)
    
    let textoAtual=texto_nome.textContent
    let valorTamanho;
    
    if (tamanhoSelelcionado==0){
        texto_nome.textContent=textoAtual.replace('45','41')
        valorTamanho=41
        srcImagemPrincipal.classList.add("caixa-pequena")
    }else{
        texto_nome.textContent=textoAtual.replace('41','45')
        valorTamanho=45
        srcImagemPrincipal.classList.remove("caixa-pequena")
    }
    return valorTamanho;
}

trocarCores()
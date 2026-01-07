const NUMERO_CAPITULOS=10;

let faixa=document.querySelector("audio")
let texto_capitulo=document.querySelector(".nome-capitulo")

let tocandoFaixa=false
let tocando_texto=document.querySelector(".tocando")
let n_capitulo=1

let botao_play=document.querySelector(".tocar")

function tocar_pausar_faixa(){
    if (!tocandoFaixa){
        //Tocar
        faixa.play()
        tocandoFaixa=true
        tocando_texto.style.display="block"
        botao_play.classList.remove("bi-play")
        botao_play.classList.add("bi-pause-fill")

    }else{
        //Pausar
        tocandoFaixa=false
        botao_play.classList.add("bi-play")
        botao_play.classList.remove("bi-pause-fill")
        faixa.pause()
        tocando_texto.style.display="none"
    }

}

function voltarFaixa(){
    if (n_capitulo>1){
        n_capitulo-=1
        texto_capitulo.textContent=`Capítulo ${n_capitulo}`
        faixa.src=`dom-casmurro/${n_capitulo}.mp3`
        tocando_texto.style.display="none"
    }else{
        n_capitulo=NUMERO_CAPITULOS
        texto_capitulo.textContent=`Capítulo ${n_capitulo}`
        faixa.src=`dom-casmurro/${n_capitulo}.mp3`
        tocando_texto.style.display="none" 
    }
}

function avancarFaixa(){
    if (n_capitulo!=NUMERO_CAPITULOS){
        n_capitulo+=1
        texto_capitulo.textContent=`Capítulo ${n_capitulo}`
        faixa.src=`dom-casmurro/${n_capitulo}.mp3`
        tocando_texto.style.display="none"
    }else{
        n_capitulo=1
        texto_capitulo.textContent=`Capítulo ${n_capitulo}`
        faixa.src=`dom-casmurro/${n_capitulo}.mp3`
        tocando_texto.style.display="none"
    }
    
}

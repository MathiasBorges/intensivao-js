let inputTexo=document.querySelector("#texto")
let chatContainer=document.querySelector("#mensagens")

const socket = io()

function enviarMensagem(){
    if(inputTexo.value!==""){
        socket.emit('nova mensagem', inputTexo.value)
        inputTexo.value=""
        //console.log(socket.id)
    }
}

inputTexo.addEventListener('keypress', (e)=>{
    if (e.key==='Enter'){
        e.preventDefault()
        enviarMensagem()
    }
})

socket.addEventListener('nova mensagem', (mensagem)=>{
    let liMensagem =document.createElement('li')
    liMensagem.textContent=mensagem
    chatContainer.appendChild(liMensagem)
    
})
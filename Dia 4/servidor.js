const http = require('http')
const express = require('express')
const app= express()

const servidorHttp= http.createServer(app)
const io= require('socket.io')(servidorHttp)

//on = addListener (evento)
io.on('connection', (socket)=>{
    console.log("Um usuário conectou")
    socket.on("nova mensagem", (mensagem)=>{
        io.emit('nova mensagem', mensagem)
    })
})

app.use(express.static('public'))

servidorHttp.listen(1000, '192.168.0.138')
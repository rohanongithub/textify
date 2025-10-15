import express from "express"
import http from "http"
import path from "path"
import Server from "socket.io"


const app = express()
const server = http.createServer(app)
const io = new Server(server)
const PORT = 9000

//Socket code below
io.on('connection',(socket)=>{
  socket.on('user-message',(message)=>{
    io.emit('message',message)
  }
  )
})


app.use(express.static(path.resolve("./public")))

app.get('/',(req,res)=>{
    res.render('index')
})
server.listen(PORT,()=>{console.log(`Server started at port ${PORT}`)})
import { createServer } from "http";
import { Server } from "socket.io";
import { HashTable } from "./hash-table.js";

const host = "0.0.0.0";
const port = 3000;

const usuarios = new HashTable(10);
const usuariosPorId = new HashTable(10);

const httpServer = createServer((req, res) => {
  res.writeHead(200);
  res.end("socket.io iniciado");
});

const io = new Server(httpServer, {
  cors: "*",
});

io.on("connection", (socket) => {
  console.log(`chegou o usuário com id ${socket.id}`);

  socket.on("registro", (username) => {
    socket.username = username;
    usuarios.set(username, socket.id);
  });

  socket.on("mensagem", (message) => {
    const partes = message.split(" ");

    const destino = partes[0].substring(1);

    const idDestino = usuarios.get(destino);

    const texto = partes.slice(1).join(" ");

    const mensagemCompleta = `@${socket.username}: ${texto}`;

    console.log("recebi uma mensagem: " + mensagemCompleta);

    io.to(idDestino).emit("mensagem", mensagemCompleta);
  });
});

httpServer.listen(port, host, () =>
  console.log(`Servidor http rodando em http://${host}:${port}`)
);

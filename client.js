import { io } from "socket.io-client";
import readline from "node:readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const socket = io("http://0.0.0.0:3000");

socket.on("connect", async () => {
  console.log("a mãe tá on!");
  socket.on("mensagem", (message) => {
    //console.log("Mensagem recebida: " + message);
    console.log("\n----------------------------------------");
    console.log("Mensagem recebida: " + message);
    console.log("----------------------------------------");
    process.stdout.write("Digite a mensagem: ");
  });

  const username = await rl.question("Digite seu username: ");
  socket.emit("registro", username);

  while (true) {
    const mensagem = await rl.question("Digite a mensagem: ");
    socket.emit("mensagem", mensagem);
  }
});

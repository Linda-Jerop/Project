const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on("connection", (socket) => {
  console.log("a user connected");

  socket.on("joinGame", (gameId) => {
    socket.join(gameId);
  });

  socket.on("makeMove", ({ gameId, index, player }) => {
    io.to(gameId).emit("moveMade", { index, player });
  });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

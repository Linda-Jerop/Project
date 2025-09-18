const socket = io("http://localhost:3000");

const gameId = new URLSearchParams(window.location.search).get("game");
socket.emit("joinGame", gameId);

function handleMove(index, player) {
  socket.emit("makeMove", { gameId, index, player });
}

socket.on("moveMade", ({ index, player }) => {
  cells[index].textContent = player;
});

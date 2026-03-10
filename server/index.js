const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.use(cors());

let bids = [];

io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("placeBid", (bid) => {
    bids.push(bid);
    io.emit("newBid", bid); // Emit new bid to all clients
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

server.listen(4000, () => {
  console.log("Server is running on port 4000");
});

import express from "express"
import http from "http"
import { Server } from "socket.io"
import bodyParser from "body-parser"

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
})

// Middleware
app.use(bodyParser.json({ limit: "5mb" }))

// Store the latest game state
let currentGameState = {}

// Socket.io connection
io.on("connection", (socket) => {
  console.log("Client connected")

  // Send the current game state to the newly connected client
  socket.emit("gameStateUpdate", currentGameState)

  socket.on("disconnect", () => {
    console.log("Client disconnected")
  })
})

// CS2 GSI endpoint
app.post("/api/gsi", (req, res) => {
  const gameState = req.body

  // Update the current game state
  currentGameState = gameState

  // Broadcast the update to all connected clients
  io.emit("gameStateUpdate", gameState)

  console.log("Received game state update:" + JSON.stringify(gameState))

  res.status(200).send("OK")
})

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).send("OK")
})

const PORT = 5000
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})


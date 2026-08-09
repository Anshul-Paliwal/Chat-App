const express = require("express");
const http = require("http");
const dotenv = require("dotenv");
const connectDB = require("./db/connect");
const setupWebSocket = require("./websocket/websocket");
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
// Create HTTP server instance (required for WebSocket integration)
const server = http.createServer(app);

// Basic health check route
app.get("/", (req, res) => {
    res.send("Chat server is running...");
});

// Initialize WebSocket server
setupWebSocket(server);

// Start listening on defined port
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

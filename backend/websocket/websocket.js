const WebSocket = require("ws");
const Message = require("../models/Message");

module.exports = (server) => {
  // Initialize WebSocket server with the provided HTTP server
  const wss = new WebSocket.Server({ server });

  // Broadcast a message to all connected clients
  const broadcast = (payload) => {
    const data = JSON.stringify(payload);
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  };

  // Handle new WebSocket client connection
  wss.on("connection", async (ws) => {
    console.log("New client connected");

    // Send last 50 chat messages to the newly connected client
    try {
      const history = await Message.find().sort({ timestamp: -1 }).limit(50).lean();
      ws.send(JSON.stringify({ type: "chatHistory", messages: history.reverse() }));
    } catch (err) {
      console.error("Failed to load chat history:", err);
    }

    // Handle incoming messages from the client
    ws.on("message", async (raw) => {
      console.log("Incoming message:", raw.toString());
      let msg;

      try {
        msg = JSON.parse(raw);
      } catch {
        return console.error("Invalid message format (not JSON)");
      }

      // Save username on connection
      if (msg.type === "username" && msg.username?.trim()) {
        ws.username = msg.username.trim();
        console.log(`${ws.username} joined`);
        return;
      }

      // Handle new chat message
      if (msg.type === "message") {
        const username = ws.username || msg.username;

        if (!username) {
          return console.warn("Message rejected: username not set");
        }

        const saved = await new Message({ username, message: msg.message }).save();

        broadcast({
          type: "message",
          message: {
            username: saved.username,
            message: saved.message,
            timestamp: saved.timestamp,
          },
        });
      }
    });

    // Handle client disconnection
    ws.on("close", () => {
      console.log(`${ws.username || "A user"} disconnected`);
    });
  });
};

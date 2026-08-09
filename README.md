# Real-Time Chat Application using MERN Stack

A full-stack real-time chat application developed.

---

## 🧩 Tech Stack

- **Frontend**: React.js (with Vite) + TailwindCSS
- **Backend**: Node.js + Express.js + WebSocket (`ws`)
- **Database**: MongoDB (via Mongoose)

---

## 🚀 Features

- Users can join the chat by entering a username.
- WebSocket connection established on join.
- Sends and receives real-time messages.
- Displays chat history (last 50 messages) on load.
- All messages are stored in MongoDB.
- Fully supports multiple users.

---

## 📁 Project Structure

```
project-root/
├── backend/
│   ├── models/Message.js
│   ├── websocket/websocket.js
│   ├── db/connect.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── UsernameInput.jsx
    │   │   └── ChatWindow.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── tailwind.config.js
    ├── index.html
    └── package.json
```

---

## 🧠 Application Architecture

### 🖥 Backend
- WebSocket server using `ws` is initialized with the Express HTTP server.
- Each WebSocket connection stores the user’s username once received.
- On message:
  - It checks for a valid username.
  - Saves message to MongoDB.
  - Broadcasts message to all connected clients.
- On connection:
  - Sends the last 50 messages from the database as `chatHistory`.

### 🌐 Frontend
- React SPA with two states:
  - Username Input Screen
  - Chat Interface
- WebSocket client connects and sends username.
- On receiving `chatHistory`, displays previous messages.
- Messages are sent with `{ type: 'message' }`, including the username and message.
- All messages are shown live as they’re received.

---

## 🛠️ How to Run Locally

### ⚙️ Backend

```bash
cd backend
npm install
node server.js
```

- Default port: `5000`
- MongoDB must be running (`.env` should contain `MONGODB_URI`)

### 🎨 Frontend

```bash
cd frontend
npm install
npm run dev
```

- Opens at `http://localhost:5173`
- Make sure backend is also running at `ws://localhost:5000`

---

## ⚙️ WebSocket Message Format

### Sent from Client:

```json
{ "type": "username", "username": "User 1" }
{ "type": "message", "username": "User 1", "message": "Hello!" }
```

### Received from Server:

```json
{ "type": "chatHistory", "messages": [ ... ] }
{ "type": "message", "message": { "username": "User 1", "message": "Hello!", "timestamp": "..." } }
```

---

## 📦 Assumptions and Design Choices

- Messages are broadcasted to **all connected users**, including the sender.
- Username is sent once and also included in each message (redundancy helps reliability).
- No user authentication system was added (not required).
- Errors and edge cases are logged but not surfaced in UI (for simplicity).

---



## Feel free to reach out for improvements or feedback.

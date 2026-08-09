import { useEffect, useRef, useState } from 'react';
import UsernameInput from './components/UsernameInput';
import ChatWindow from './components/ChatWindow';

const App = () => {
  // State to track the current username and chat messages
  const [username, setUsername] = useState('');
  const [messages, setMessages] = useState([]);

  // WebSocket connection reference
  const socketRef = useRef(null);

  // Establish WebSocket connection after username is set
  useEffect(() => {
    if (username) {
      socketRef.current = new WebSocket('wss://real-time-chat-app-ziap.onrender.com');

      // Send username to backend when socket opens
      socketRef.current.onopen = () => {
        socketRef.current.send(JSON.stringify({ type: 'username', username }));
      };

      // Handle incoming messages from the server
      socketRef.current.onmessage = (event) => {
        const data = JSON.parse(event.data);

        // Load initial chat history
        if (data.type === 'chatHistory') {
          setMessages(data.messages);
        }

        // Append new chat messages
        else if (data.type === 'message') {
          setMessages(prev => [...prev, data.message]);
        }
      };

      // Log connection close or error
      socketRef.current.onclose = () => console.log('WebSocket disconnected');
      socketRef.current.onerror = (err) => console.error('WebSocket error', err);
    }
  }, [username]);

  // Send message to the server via WebSocket
  const sendMessage = (msgText) => {
    const msg = {
      type: 'message',
      username,
      message: msgText,
    };
    socketRef.current.send(JSON.stringify(msg));
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-100">
      {/* Render username input or chat interface based on login state */}
      {!username ? (
        <UsernameInput onSubmit={setUsername} />
      ) : (
        <ChatWindow username={username} messages={messages} onSend={sendMessage} />
      )}
    </div>
  );
};

export default App;

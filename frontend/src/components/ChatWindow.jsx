import { useState, useRef, useEffect } from 'react';

const ChatWindow = ({ username, messages, onSend }) => {
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef(null);

  // Send message when user clicks Send or presses Enter
  const handleSend = () => {
    if (newMessage.trim()) {
      onSend(newMessage.trim());
      setNewMessage('');
    }
  };

  // Auto-scroll to the latest message when message list updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="bg-white w-full max-w-2xl h-[80vh] rounded shadow flex flex-col overflow-hidden">
      
      {/* Header with welcome message */}
      <div className="bg-blue-500 text-white px-4 py-2 font-semibold text-center">
        Welcome, {username}!
      </div>

      {/* Message list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.username === username ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`p-2 rounded-md ${
                msg.username === username ? 'bg-blue-100' : 'bg-gray-200'
              }`}
            >
              <strong>{msg.username}: </strong>{msg.message}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Message input and send button */}
      <div className="p-4 border-t flex gap-2">
        <input
          className="border rounded w-full px-3 py-2"
          value={newMessage}
          placeholder="Type your message..."
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={handleSend}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;

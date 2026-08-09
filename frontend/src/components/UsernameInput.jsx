import { useState } from 'react';

const UsernameInput = ({ onSubmit }) => {
  // Local state to hold the input value
  const [input, setInput] = useState('');

  return (
    <div className="bg-white p-6 rounded shadow w-96 text-center">
      <h2 className="text-2xl font-semibold mb-4">Enter Username</h2>

      {/* Username input field */}
      <input
        className="border px-3 py-2 rounded w-full mb-4"
        placeholder="Your name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {/* Join button triggers onSubmit with trimmed input */}
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full"
        onClick={() => input.trim() && onSubmit(input.trim())}
      >
        Join Chat
      </button>
    </div>
  );
};

export default UsernameInput;

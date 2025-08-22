import './App.css'
import React, { useState } from 'react';

const App = () => {
  // Server se aaye hue messages ko store karne ke liye state
  const [messages, setMessages] = useState([]);

  // Button click par server ko request bhejega
  const fetchData = async (endpoint) => {
    try {
      
      // Pehle
// const response = await fetch(`http://localhost:3000/${endpoint}`);

// Ab Render URL ke sath
const response = await fetch(`https://my-node-express-app-3oh6.onrender.com/${endpoint}`);
      const data = await response.text(); // Text response expect kar rahe hain
      
      // Naye message ko existing messages list mein add karein
      setMessages(prevMessages => [...prevMessages, data]);
      
    } catch (error) {
      console.error("Error fetching data:", error);
      setMessages(prevMessages => [...prevMessages, "Error: Could not fetch data."]);
    }
  };

  return (
    <div>
      <h1>Server Interaction</h1>
      
      <button onClick={() => fetchData('todos/1')}>Fetch Todo 1</button>
      <button onClick={() => fetchData('todos/2')}>Fetch Todo 2</button>
      <button onClick={() => fetchData('todos/3')}>Fetch Todo 3</button>

      <h2>Messages from Server:</h2>
      {messages.length > 0 ? (
        <ul>
          {messages.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>
      ) : (
        <p>No messages yet. Click a button to get started!</p>
      )}
    </div>
  );
};

export default App;

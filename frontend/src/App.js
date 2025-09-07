import React, { useState } from "react";
import './App.css';

function App() {
  const [user, setUser] = useState("User1");
  const [text, setText] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    try {
      const res = await fetch(`http://localhost:8000/send?user=${user}&text=${text}`);
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setReply(data.reply);
    } catch (err) {
      console.error(err);
      setReply(text); // echo back message if server fails
    }
  };

  return (
    <div className="container">
      <h2>Chat App</h2>
      <input 
        className="input-box"
        value={user} 
        onChange={(e) => setUser(e.target.value)} 
        placeholder="User" 
      />
      <input 
        className="input-box"
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type a message" 
      />
      <button className="send-btn" onClick={sendMessage}>Send</button>
      <p className="reply"><b>Reply:</b> {reply}</p>
    </div>
  );
}

export default App;

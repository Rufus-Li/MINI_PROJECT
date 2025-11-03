import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useChat } from "../context/ChatContext";
import "./ChatPage.css";

export default function ChatPage() {
  const { username } = useParams();
  const { chats, sendMessage } = useChat();

  const [input, setInput] = useState("");
  const messages = chats[username] || [];

  const handleSend = () => {
    if (!input.trim()) return;

    // Detect spam
    const isSpam =
      input.toLowerCase().includes("click here") ||
      input.toLowerCase().includes("free");

    sendMessage(username, input, isSpam);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <img
          src="https://www.w3schools.com/w3images/avatar2.png"
          alt="dp"
          className="header-avatar"
        />
        <span>{username}</span>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="no-messages">Start the conversation...</div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`message-row ${m.from}`}>
            {m.from !== "me" && (
              <img
                src="https://www.w3schools.com/w3images/avatar2.png"
                alt="dp"
                className="avatar"
              />
            )}
            <div className={`bubble ${m.from} ${m.isSpam ? "spam" : ""}`}>
              <span>{m.text}</span>
              <div className="msg-time">{m.time}</div>
            </div>
            {m.from === "me" && (
              <img
                src="https://www.w3schools.com/w3images/avatar2.png"
                alt="dp"
                className="avatar me-avatar"
              />
            )}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type a message"
        />
        <button onClick={handleSend}>➤</button>
      </div>
    </div>
  );
}

import React from "react";
import { useNavigate } from "react-router-dom";
import { useChat } from "../context/ChatContext";
import "./ContactList.css";

const contacts = [
  { name: "Pranish", type: "normal" },
  { name: "Ankur", type: "normal" },
];

export default function ContactList() {
  const navigate = useNavigate();
  const { chats } = useChat();

  return (
    <div className="contactlist">
      <h2 className="header">Messages</h2>
      <ul>
        {contacts.map((c, i) => {
          const userMessages = chats[c.name] || [];
          const lastMsg = userMessages[userMessages.length - 1];
          return (
            <li
              key={i}
              className={`contact-item ${c.type}`}
              onClick={() =>
                c.type === "normal" && navigate(`/chat/${c.name}`)
              }
            >
              <img
                src="https://www.w3schools.com/w3images/avatar2.png"
                alt="dp"
                className="avatar"
              />
              <div className="contact-info">
                <div className="contact-row">
                  <span className="name">{c.name}</span>
                  {lastMsg && <span className="time">{lastMsg.time}</span>}
                </div>
                <div className="message">
                  {lastMsg ? lastMsg.text : "No messages yet"}
                </div>
              </div>
              {c.type === "spam" && <span className="warning">⚠️</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

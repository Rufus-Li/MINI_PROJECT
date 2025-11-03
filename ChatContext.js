import React, { createContext, useState, useContext } from "react";

const ChatContext = createContext();

export function ChatProvider({ children }) {
  // Store messages per user
  const [chats, setChats] = useState({
    Pranish: [],
    Ankur: [],
    "Unknown Sender": [],
  });

  const sendMessage = (user, text, isSpam = false) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newMessage = { from: "me", text, time, isSpam };

    setChats((prev) => ({
      ...prev,
      [user]: [...(prev[user] || []), newMessage],
    }));
  };

  return (
    <ChatContext.Provider value={{ chats, sendMessage }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}

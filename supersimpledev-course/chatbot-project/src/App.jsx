import { useState } from "react";

import ChatInput from "./components/ChatInput.jsx";
import ChatMessages from "./components/ChatMessages.jsx";

import "./App.css";

export default function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: "Hello!",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hello, how can I help you?",
      sender: "robot",
      id: "id2",
    },
    {
      message: "Can you give me today's date?",
      sender: "user",
      id: "id3",
    },
    {
      message: "Today is October 10, 2023.",
      sender: "robot",
      id: "id4",
    },
  ]);

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

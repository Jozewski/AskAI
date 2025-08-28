import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./NavBar.jsx";
import { Prompt } from "./Prompt.jsx";
import MessageList from "./MessageList.jsx";
import axios from "axios";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [finalResponse, setFinalResponse] = useState("");
  const [messages, setMessages] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/messages`,
      {
        model: "gemma2",
        prompt: prompt,
      }
    );
  };

  useEffect(() => {
    const getMessages = async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/messages`
      );
      console.log("response", response);
      setMessages(response.data.messages);
    };
    getMessages();
  }, []);

  return (
    <>
    <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <Prompt
              prompt={prompt}
              setPrompt={setPrompt}
              finalResponse={finalResponse}
              setFinalResponse={setFinalResponse}
            />
          }
        />
        <Route
          path="/messages"
          element={
            <MessageList messages={messages} setMessages={setMessages} />
          }
        />
      </Routes>
    </>
  );
}

export default App;

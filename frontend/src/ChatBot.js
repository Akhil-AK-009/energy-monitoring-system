import React, { useState } from "react";
import axios from "axios";

function Chatbot() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setReply(""); // Clear previous reply while waiting
    try {
      const res = await axios.post("http://localhost:5000/chat", {
        question: input,
      });
      setReply(res.data.answer);
    } catch (err) {
      setReply("❌ Sorry, the AI server failed to connect.");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        margin: "2rem auto",
        padding: "1.5rem",
        border: "1px solid #ccc",
        borderRadius: "10px",
        maxWidth: "480px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <h3 style={{ textAlign: "center", marginBottom: "1rem" }}>
        EMS AI Chatbot 🤖
      </h3>
      <div style={{ display: "flex", marginBottom: "1rem" }}>
        <input
          style={{
            flex: 1,
            padding: "0.6rem 0.8rem",
            fontSize: "1rem",
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginRight: "0.5rem",
          }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me about EMS…"
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          style={{
            padding: "0.6rem 1rem",
            fontSize: "1rem",
            borderRadius: "4px",
            backgroundColor: "#007bff",
            color: "#fff",
            cursor: loading ? "not-allowed" : "pointer",
            border: "none",
          }}
        >
          Ask
        </button>
      </div>

      <div style={{ marginTop: "1rem" }}>
        {loading && <em>🤖 Thinking...</em>}
        {!loading && reply && (
          <div
            style={{
              backgroundColor: "#fff",
              padding: "1rem",
              borderRadius: "6px",
              border: "1px solid #ddd",
              color: "#2c2c2c",
              fontSize: "1.05rem",
              lineHeight: "1.4",
              whiteSpace: "pre-wrap",
            }}
          >
            <strong>AI:</strong> {reply}
          </div>
        )}
      </div>
    </div>
  );
}

export default Chatbot;

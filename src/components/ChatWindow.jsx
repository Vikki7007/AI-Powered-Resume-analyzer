import React, { useState, useEffect } from "react";
import { Button, List, Typography, Input } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { setProfile } from "../features/candidateSlice";
import { generateQuestion, scoreAnswer } from "../services/aiService";

function ChatWindow() {
  const profile = useSelector((state) => state.candidate.profile);
  const dispatch = useDispatch();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);

  const difficulties = ["Easy", "Easy", "Medium", "Medium", "Hard", "Hard"];

  // Step 1: Ask for missing profile info before interview
  useEffect(() => {
    if (profile && (profile.name || profile.email || profile.phone)) {
      let missing = [];
      if (!profile.name) missing.push("name");
      if (!profile.email) missing.push("email");
      if (!profile.phone) missing.push("phone");

      if (missing.length > 0) {
        setMessages([{ sender: "AI", text: `Before we begin, please provide your ${missing.join(", ")}.` }]);
      } else {
        setMessages([{ sender: "AI", text: `Hey ${profile.name}! Welcome to your interview 🚀` }]);
      }
    }
  }, [profile]);

  const startInterview = async () => {
    setQuestionIndex(0);
    const q = await generateQuestion(difficulties[0]);
    setCurrentQuestion(q);
    setMessages((prev) => [...prev, { sender: "AI", text: `First question (${difficulties[0]}): ${q}` }]);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Case 1: Filling missing info
    if (messages[0]?.text.includes("Before we begin")) {
      if (!profile.name) dispatch(setProfile({ ...profile, name: input }));
      else if (!profile.email) dispatch(setProfile({ ...profile, email: input }));
      else if (!profile.phone) dispatch(setProfile({ ...profile, phone: input }));

      setMessages([{ sender: "AI", text: `Thanks! Now we’re ready.` }]);
      setInput("");
      return;
    }

    // Case 2: Normal Q&A
    const newMessages = [...messages, { sender: "You", text: input }];
    setMessages(newMessages);

    const result = await scoreAnswer(currentQuestion, input);
    setMessages((prev) => [...prev, { sender: "AI", text: `Score: ${result.score}/10 - ${result.explanation}` }]);

    setInput("");

    const nextIndex = questionIndex + 1;
    if (nextIndex < difficulties.length) {
      const q = await generateQuestion(difficulties[nextIndex]);
      setCurrentQuestion(q);
      setQuestionIndex(nextIndex);
      setMessages((prev) => [...prev, { sender: "AI", text: `Next question (${difficulties[nextIndex]}): ${q}` }]);
    } else {
      setMessages((prev) => [...prev, { sender: "AI", text: "✅ Interview finished! Generating summary..." }]);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      {messages.length === 0 && (
        <Button type="primary" onClick={startInterview}>Start Interview</Button>
      )}

      <List
        style={{ marginTop: 20, minHeight: 200, background: "#fafafa", padding: 10 }}
        dataSource={messages}
        renderItem={(msg, idx) => (
          <List.Item key={idx}>
            <Typography.Text strong>{msg.sender}:</Typography.Text> {msg.text}
          </List.Item>
        )}
      />

      {messages.length > 0 && (
        <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
          <Input.TextArea
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer here..."
          />
          <Button type="primary" onClick={sendMessage}>Send</Button>
        </div>
      )}
    </div>
  );
}

export default ChatWindow;

import React from "react";
import { Tabs } from "antd";
import ResumeUpload from "./components/ResumeUpload";
import ChatWindow from "./components/ChatWindow";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <Tabs
      defaultActiveKey="1"
      items={[
        { key: "1", label: "Interviewee", children: (
            <>
              <ResumeUpload />
              <ChatWindow />
            </>
        )},
        { key: "2", label: "Interviewer", children: <Dashboard /> },
      ]}
    />
  );
}

export default App;

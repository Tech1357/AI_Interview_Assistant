// src/App.js
import React from "react";
import { Tabs, Layout } from "antd";
import ResumeUpload from "./components/ResumeUpload";
import Chat from "./components/Chat";
import Dashboard from "./components/Dashboard";
import { useSelector } from "react-redux";

const { Content } = Layout;

export default function App() {
  const candidates = useSelector((state) => state.candidate.candidates);
  const activeCandidate =
    candidates.length > 0 ? candidates[candidates.length - 1] : null;

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content style={{ padding: 24 }}>
        <h1>AI Interview Assistant</h1>
        <Tabs defaultActiveKey="1">
          <Tabs.TabPane tab="Interviewee (Chat)" key="1">
            <ResumeUpload />
            {activeCandidate ? (
              <Chat candidateId={activeCandidate.id} />
            ) : (
              <p>Please upload resume to start interview.</p>
            )}
          </Tabs.TabPane>
          <Tabs.TabPane tab="Interviewer (Dashboard)" key="2">
            <Dashboard />
          </Tabs.TabPane>
        </Tabs>
      </Content>
    </Layout>
  );
}

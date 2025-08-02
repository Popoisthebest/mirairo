import React, { useState } from "react";

const dummyJobs = [
  {
    id: 1,
    title: "프론트엔드 개발자 (논문 수 3개 이상 신청 가능)",
    name: "안재민",
    location: "인공지능 수학실",
    grade: "1~2학년",
    deadline: "2025-08-31",
    desc: "AI 논문 요약 프로그램 개발 같이할 사람 급구.",
    applied: false,
  },
  {
    id: 2,
    title: "산화반응 세특 실험 같이 할 사람",
    name: "안동준",
    location: "멀티 3실",
    grade: "1학년",
    deadline: "2025-11-21",
    desc: "산화반응 세특 실험 같이 할 사람",
    applied: false,
  },
  {
    id: 3,
    title: "조선 후기 사상 연구 같이 할 사람 급구",
    name: "김진의",
    location: "역사실",
    grade: "2~3학년",
    deadline: "2025-08-10",
    desc: "조선 후기 사상 연구 같이 할 사람 급구",
    applied: false,
  },
  {
    id: 4,
    title: "모의주식투자 대회 운영진을 모집합니다.",
    name: "김지태",
    location: "진로실",
    grade: "1~3학년",
    deadline: "2025-09-10",
    desc: "모의주식투자 대회 운영진을 모집합니다.",
    applied: false,
  },
];

function ChatBox({ job, onClose }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (input.trim() === "") return;
    setMessages([...messages, { text: input, from: "me" }]);
    setInput("");
  };
  return (
    <div
      style={{
        position: "fixed",
        right: 32,
        bottom: 32,
        width: 340,
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
        zIndex: 2000,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "#232323",
          color: "#fff",
          padding: "16px 20px",
          fontWeight: 700,
          fontSize: 17,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {job.name} 모집자
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 20,
            cursor: "pointer",
          }}
        >
          &times;
        </button>
      </div>
      <div
        style={{
          flex: 1,
          minHeight: 120,
          maxHeight: 220,
          overflowY: "auto",
          padding: 16,
          background: "#fafbfc",
        }}
      >
        {messages.length === 0 && (
          <div style={{ color: "#aaa", fontSize: 15 }}>
            메세지를 입력해보세요.
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} style={{ textAlign: "right", marginBottom: 8 }}>
            <span
              style={{
                background: "#e6e6e6",
                color: "#232323",
                borderRadius: 8,
                padding: "6px 14px",
                display: "inline-block",
                fontSize: 15,
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <form
        onSubmit={handleSend}
        style={{
          display: "flex",
          borderTop: "1px solid #eee",
          background: "#fafbfc",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            padding: 14,
            fontSize: 15,
            background: "#fafbfc",
          }}
          placeholder="메세지를 입력하세요"
        />
        <button
          type="submit"
          style={{
            background: "#232323",
            color: "#fff",
            border: "none",
            borderRadius: 0,
            padding: "0 22px",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          전송
        </button>
      </form>
    </div>
  );
}

const Recruit = () => {
  const [chatJob, setChatJob] = useState(null);
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#fafbfc",
        justifyContent: "center",
      }}
    >
      {/* 왼쪽 광고 */}
      <div
        style={{
          width: 250,
          height: 834,
          marginTop: 64,
          marginRight: 25,
          border: "2px solid #bbb",
          borderRadius: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={require("../assets/ad/Group 3.png")}
          alt="ad1"
          style={{
            width: 246,
            height: 830,
            objectFit: "cover",
            borderRadius: 16,
          }}
        />
      </div>
      {/* 메인 컨텐츠 */}
      <div
        style={{ maxWidth: 800, width: 800, padding: 24, position: "relative" }}
      >
        <div style={{ height: 40 }} /> {/* 상단 여백 */}
        {dummyJobs.map((job) => (
          <div
            key={job.id}
            style={{
              background: "#fff",
              color: "#232323",
              borderRadius: 20,
              padding: 32,
              marginBottom: 32,
              boxShadow: "4px 4px 0 #bbb",
              border: "2px solid #222",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 8 }}>
              {job.title}
            </div>
            <div
              style={{
                color: "#555",
                fontWeight: 600,
                fontSize: 17,
                marginBottom: 6,
              }}
            >
              - {job.name}
            </div>
            <div style={{ color: "#888", fontSize: 15, marginBottom: 10 }}>
              위치: {job.location} / {job.grade} / 마감일: {job.deadline}
            </div>
            <div
              style={{
                color: "#444",
                fontSize: 15,
                marginBottom: 18,
                lineHeight: 1.6,
              }}
            >
              {job.desc}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                style={{
                  background: job.applied ? "#f3f3f3" : "#232323",
                  color: job.applied ? "#aaa" : "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "10px 32px",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: job.applied ? "not-allowed" : "pointer",
                  transition: "background 0.2s, color 0.2s",
                }}
                disabled={job.applied}
                onClick={() => setChatJob(job)}
              >
                {job.applied ? "메세지 보냄" : "메세지 보내기"}
              </button>
            </div>
          </div>
        ))}
        {chatJob && <ChatBox job={chatJob} onClose={() => setChatJob(null)} />}
      </div>
      {/* 오른쪽 광고 */}
      <div
        style={{
          width: 250,
          height: 834,
          marginTop: 64,
          marginLeft: 25,
          border: "2px solid #bbb",
          borderRadius: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={require("../assets/ad/Group 4.png")}
          alt="ad2"
          style={{
            width: 246,
            height: 830,
            objectFit: "cover",
            borderRadius: 16,
          }}
        />
      </div>
    </div>
  );
};

export default Recruit;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { papers } from "../papers";

const INITIAL_TOKEN = 25;

const Store = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState(INITIAL_TOKEN);

  return (
    <div
      style={{
        position: "relative",
        maxWidth: 900,
        margin: "0 auto",
        padding: "48px 0",
      }}
    >
      {/* 토큰 표시 */}
      <div
        style={{
          position: "absolute",
          top: 24,
          right: 0,
          fontSize: 20,
          fontWeight: 700,
          color: "#7a3aed",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        잔여 토큰: {token} <span style={{ fontSize: 22 }}>🪙</span>
      </div>
      {papers.map((paper, idx) => (
        <div key={paper.id}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 24,
              cursor: "pointer",
              padding: "32px 0 24px 0",
            }}
            onClick={() => navigate(`/store/${paper.id}`, { state: { token } })}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: 600,
                color: "#e0e0e0",
                minWidth: 60,
                textAlign: "right",
                lineHeight: 1.1,
              }}
            >
              {String(idx + 1).padStart(2, "0")}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  marginBottom: 10,
                  color: "#222",
                }}
              >
                {paper.title}
              </div>
              <div style={{ color: "#444", fontSize: 16, marginBottom: 4 }}>
                {paper.author} ｜ {paper.journal} ｜ {paper.year} ｜{" "}
                {paper.pages}
              </div>
              <div style={{ color: "#888", fontSize: 15 }}>
                {paper.type} ｜ KCI등재 ｜{" "}
                {paper.keywords && paper.keywords.length > 0
                  ? paper.keywords[0]
                  : ""}
              </div>
            </div>
          </div>
          {idx !== papers.length - 1 && (
            <div
              style={{ borderTop: "1.5px solid #eee", margin: "0 0 0 60px" }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default Store;

import React, { useState, useRef } from "react";

const COIN_ANIMATION_COUNT = 5;
const COIN_ANIMATION_DURATION = 700; // ms
const COIN_ANIMATION_DELAY = 120; // ms

const PaperDetail = ({ paper, token }) => {
  const [isBought, setIsBought] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [localToken, setLocalToken] = useState(token);
  const [flyingCoins, setFlyingCoins] = useState([]); // [{id, visible}]
  const animatingRef = useRef(false);

  const handleBuy = () => {
    if (isBought || localToken < 5) return;
    setShowModal(true);
  };

  const confirmBuy = () => {
    setShowModal(false);
    if (animatingRef.current) return;
    animatingRef.current = true;
    // 5개 코인 애니메이션 순차 실행
    setFlyingCoins(
      Array(COIN_ANIMATION_COUNT)
        .fill(0)
        .map((_, i) => ({ id: i, visible: true }))
    );
    // 구매 완료 처리(마지막 코인 애니메이션 끝난 뒤)
    setTimeout(() => {
      setFlyingCoins([]);
      setIsBought(true);
      setLocalToken((t) => t - 5);
      animatingRef.current = false;
    }, COIN_ANIMATION_DURATION + COIN_ANIMATION_DELAY * (COIN_ANIMATION_COUNT - 1) + 100);
  };

  if (!paper) return <div>논문 정보를 찾을 수 없습니다.</div>;
  return (
    <div
      style={{
        display: "flex",
        gap: 64,
        padding: "64px 0 0 0",
        maxWidth: 1400,
        minHeight: "80vh",
        margin: "0 auto",
        alignItems: "flex-start",
        position: "relative",
      }}
    >
      {/* 코인 날아가는 애니메이션 */}
      <div style={{ position: "absolute", top: 24, right: 0, zIndex: 10 }}>
        {flyingCoins.map((coin, i) => (
          <span
            key={coin.id}
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              fontSize: 28,
              opacity: 0,
              animation: `flyCoinUp ${COIN_ANIMATION_DURATION}ms cubic-bezier(.4,1.6,.6,1) forwards`,
              animationDelay: `${i * COIN_ANIMATION_DELAY}ms`,
              pointerEvents: "none",
            }}
          >
            🪙
          </span>
        ))}
      </div>
      <style>{`
        @keyframes flyCoinUp {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          60% { opacity: 1; transform: translateY(-40px) scale(1.2); }
          100% { opacity: 0; transform: translateY(-90px) scale(0.7); }
        }
      `}</style>
      {/* 구매 확인 모달 */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.25)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
              padding: 40,
              minWidth: 340,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
              정말 논문을 구매하시겠습니까?
            </div>
            <div style={{ fontSize: 16, color: "#e44", marginBottom: 28 }}>
              토큰 5개가 소모됩니다.
            </div>
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: "10px 28px",
                  borderRadius: 8,
                  border: "1px solid #ccc",
                  background: "#fff",
                  fontWeight: 600,
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                취소
              </button>
              <button
                onClick={confirmBuy}
                style={{
                  padding: "10px 28px",
                  borderRadius: 8,
                  border: "none",
                  background: "#e44",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                구매하기
              </button>
            </div>
          </div>
        </div>
      )}
      {/* 표지 이미지 */}
      <div
        style={{
          minWidth: 360,
          background: "#f5f5f5",
          borderRadius: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 520,
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
        }}
      >
        <img
          src={paper.cover}
          alt="cover"
          style={{
            width: 260,
            height: 380,
            objectFit: "cover",
            borderRadius: 12,
            boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
          }}
        />
      </div>
      {/* 논문 정보 */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 38,
            fontWeight: 800,
            marginBottom: 18,
            lineHeight: 1.2,
          }}
        >
          {paper.title}
        </div>
        <div style={{ color: "#888", fontSize: 22, marginBottom: 28 }}>
          {paper.engTitle}
        </div>
        <div
          style={{
            display: "flex",
            gap: 36,
            flexWrap: "wrap",
            marginBottom: 18,
            fontSize: 18,
          }}
        >
          <div>
            자료유형{" "}
            <span
              style={{
                background: "#f0f4fa",
                color: "#3a6bdb",
                borderRadius: 8,
                padding: "4px 14px",
                fontSize: 16,
                marginLeft: 8,
              }}
            >
              {paper.type}
            </span>
          </div>
          <div>
            저자정보{" "}
            <span style={{ color: "#222", marginLeft: 8 }}>{paper.author}</span>
          </div>
          <div>
            저널정보{" "}
            <span style={{ color: "#222", marginLeft: 8 }}>
              {paper.journal}
            </span>
          </div>
          <div>
            발행연도{" "}
            <span style={{ color: "#222", marginLeft: 8 }}>{paper.year}</span>
          </div>
          <div>
            수록면{" "}
            <span style={{ color: "#222", marginLeft: 8 }}>{paper.pages}</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 36,
          }}
        >
          <span style={{ color: "#e44", fontWeight: 700, fontSize: 20 }}>
            이용수 {paper.usage.toLocaleString()}
          </span>
          <span
            style={{
              background: "#f0f4fa",
              color: "#e44",
              borderRadius: 8,
              padding: "4px 14px",
              fontSize: 16,
            }}
          >
            DSHS Top 0.1%
          </span>
        </div>
        <div style={{ display: "flex", gap: 24, marginBottom: 48 }}>
          <button
            style={{
              border: "1px solid #d0d0d0",
              borderRadius: 10,
              padding: "14px 36px",
              background: "#fff",
              color: "#7a3aed",
              fontWeight: 700,
              fontSize: 20,
              cursor: "pointer",
            }}
          >
            💜 인용하기
          </button>
          <button
            style={{
              border: "none",
              borderRadius: 10,
              padding: "14px 36px",
              background: "#e44",
              color: "#fff",
              fontWeight: 700,
              fontSize: 20,
              cursor: "pointer",
            }}
          >
            📖 논문보기
          </button>
          <button
            style={{
              border: "none",
              borderRadius: 10,
              padding: "14px 36px",
              background: "#e44",
              color: "#fff",
              fontWeight: 700,
              fontSize: 20,
              cursor: localToken < 5 || isBought ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              opacity: isBought ? 0.6 : 1,
              transition: "opacity 0.2s",
            }}
            onClick={handleBuy}
            disabled={localToken < 5 || isBought}
          >
            <span style={{ fontSize: 24 }}>🪙</span>{" "}
            {isBought ? "구매 완료" : "논문 구매하기(5토큰)"}
          </button>
        </div>
        <div
          style={{ borderTop: "2px solid #eee", marginTop: 36, paddingTop: 36 }}
        >
          <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 16 }}>
            초록 · 키워드
          </div>
          <div
            style={{
              color: "#222",
              fontSize: 18,
              marginBottom: 14,
              lineHeight: 1.7,
            }}
          >
            {paper.abstract}
          </div>
          <div style={{ color: "#888", fontSize: 17 }}>
            {paper.keywords &&
              paper.keywords.map((kw, i) => (
                <span
                  key={i}
                  style={{
                    marginRight: 12,
                    background: "#f0f4fa",
                    borderRadius: 8,
                    padding: "4px 16px",
                  }}
                >
                  #{kw}
                </span>
              ))}
          </div>
        </div>
        {/* 잔여 토큰 표시 (상단과 일치) */}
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
          잔여 토큰: {localToken} <span style={{ fontSize: 22 }}>🪙</span>
        </div>
      </div>
    </div>
  );
};

export default PaperDetail;

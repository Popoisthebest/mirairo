import React from "react";
import group1 from "../assets/ad/Group 1.png";
import group2 from "../assets/ad/Group 2.png";
import docImg from "../assets/img/doc.png";

const aiPapers = [
  {
    title: "국내 시도군별 V2G 기술 적용 적합성 및 해외 사례 연구 ",
    desc: "V2G 기술의 모델링 및 평가",
  },
  {
    title: "「관동별곡」의 정치적 독법: 메시지 전달 구조 고찰",
    desc: "정치적 메시지 및 체제 내 위치 인식을 분석",
  },
  {
    title: "관세정책이 글로벌 공급망에 미친 파급 효과",
    desc: "반도체, 철강, 농산물 분야 중심",
  },
];

const ranking = [
  { name: "인공지능 편향성과 알고리즘 책임" },
  { name: "관세정책 정치경제학: 트럼프 사례" },
  { name: "기후위기 에너지 안보 전략 비교" },
  { name: "문학작품 속 공간 서사의 정치 의미" },
  { name: "공공데이터 개방이 사회 혁신 영향" },
  { name: "플랫폼 노동 확산과 전통 노동법" },
  { name: "한국 정치 지역주의 투표 양상" },
  { name: "표현 자유와 혐오표현 규제 충돌" },
  { name: "디지털 미디어 시대 기억 정치학" },
  { name: "비동기 원격교육 학습 효능 고찰" },
];

const ChatIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 38 38"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="3"
      y="3"
      width="32"
      height="22"
      rx="6"
      fill="#fff"
      stroke="#888"
      strokeWidth="2"
    />
    <ellipse cx="12" cy="14" rx="2" ry="2" fill="#888" />
    <ellipse cx="19" cy="14" rx="2" ry="2" fill="#888" />
    <ellipse cx="26" cy="14" rx="2" ry="2" fill="#888" />
    <polygon
      points="19,25 15,21 23,21"
      fill="#fff"
      stroke="#888"
      strokeWidth="2"
    />
  </svg>
);

function Home() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden", // 스크롤 비활성화
        background: "#f7f9fa",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "center",
          alignItems: "flex-start",
          boxSizing: "border-box",
          padding: "0 0",
          overflow: "hidden",
        }}
      >
        {/* 좌측 배너 */}
        <div
          style={{
            flex: "0 0 150px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxSizing: "border-box",
            padding: "2vh 0",
            marginLeft: "25px",
          }}
        >
          <div
            style={{
              width: 250,
              height: "75vh",
              background: "#e0e0e0",
              borderRadius: 10,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 12px #eee",
            }}
          >
            <img
              src={group1}
              alt="좌측 배너"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        </div>
        {/* 메인 컨텐츠 */}
        <div
          style={{
            flex: "1 1 0",
            maxWidth: 1400,
            margin: "0 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            boxSizing: "border-box",
            padding: "80px 0 0 0",
            height: "80vh", // 배너와 높이 맞춤
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              gap: 32,
              alignItems: "stretch",
            }}
          >
            {/* 논문 카드 영역 */}
            <div
              style={{
                flex: 3,
                background: "#fff",
                borderRadius: 18,
                padding: 32,
                minHeight: 520,
                boxShadow: "4px 4px 0 #bbb",
                border: "2px solid #222",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 28,
                  borderBottom: "2px solid #222",
                  paddingBottom: 2,
                  marginBottom: 24,
                }}
              >
                AI 추천논문
              </div>
              <div
                style={{
                  display: "flex",
                  flex: 1,
                  gap: 32,
                  justifyContent: "space-between",
                  minHeight: 0,
                }}
              >
                {aiPapers.map((paper, idx) => (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      background: "#fff",
                      border: "2px solid #222",
                      borderRadius: 8,
                      minHeight: 320,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 4px",
                      boxSizing: "border-box",
                    }}
                  >
                    <img
                      src={docImg}
                      alt="논문"
                      style={{
                        width: "70%",
                        height: "auto",
                        objectFit: "contain",
                        display: "block",
                      }}
                    />

                    <div
                      style={{
                        width: "80%",
                        height: 18,
                        borderBottom: "3px wavy #222",
                        margin: "0 auto 8px auto",
                      }}
                    />
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 16,
                        color: "#222",
                        textAlign: "center",
                        wordBreak: "keep-all",
                      }}
                    >
                      {paper.title}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: "#888",
                        textAlign: "center",
                        marginTop: 4,
                        wordBreak: "keep-all",
                      }}
                    >
                      {paper.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* 랭킹 실시간 */}
            <div
              style={{
                flex: 1.2,
                background: "#fff",
                borderRadius: 18,
                padding: 24,
                minHeight: 520,
                boxShadow: "4px 4px 0 #bbb",
                border: "2px solid #222",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxSizing: "border-box",
              }}
            >
              <div>
                <div
                  style={{ fontWeight: 700, fontSize: 24, marginBottom: 10 }}
                >
                  랭킹 실시간
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    marginBottom: 12,
                    border: "2px solid #222",
                    borderRadius: 6,
                    padding: "4px 0",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{ fontWeight: 700, fontSize: 16, padding: "0 8px" }}
                  >
                    전체
                  </span>
                  <span
                    style={{ fontWeight: 700, fontSize: 16, padding: "0 8px" }}
                  >
                    07
                  </span>
                  <span
                    style={{ fontWeight: 700, fontSize: 16, padding: "0 8px" }}
                  >
                    08
                  </span>
                  <span
                    style={{ fontWeight: 700, fontSize: 16, padding: "0 8px" }}
                  >
                    09
                  </span>
                </div>
                <ol style={{ paddingLeft: 18, marginTop: 30 }}>
                  {ranking.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        fontSize: 16,
                        marginBottom: 24,
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <span style={{ fontWeight: 700 }}>{idx + 1}</span>
                      <span style={{ flex: 1 }}>{item.name}</span>
                      <span style={{ fontSize: 18, color: "#bbb" }}>&gt;</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
        {/* 우측 배너 */}
        <div
          style={{
            flex: "0 0 150px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxSizing: "border-box",
            padding: "2vh 0",
            marginRight: "25px",
          }}
        >
          <div
            style={{
              width: 250,
              height: "75vh",
              borderRadius: 10,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 12px #eee",
            }}
          >
            <img
              src={group2}
              alt="우측 배너"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        </div>
      </div>
      {/* 문의하기 버튼 - 오른쪽 하단 고정, 원형, 그림자 */}
      <button
        style={{
          position: "fixed",
          right: 40,
          bottom: 40,
          zIndex: 100,
          background: "#fff",
          border: "2px solid #222",
          borderRadius: "50%",
          width: 64,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px #f7f7f7",
          cursor: "pointer",
        }}
      >
        <ChatIcon />
      </button>
    </div>
  );
}

export default Home;

import React from "react";
import { useParams, useLocation } from "react-router-dom";
import { papers } from "../papers";
import PaperDetail from "../components/PaperDetail";

const PaperDetailPage = () => {
  const { paperId } = useParams();
  const location = useLocation();
  const paper = papers.find((p) => String(p.id) === String(paperId));
  // 토큰 상태와 setter를 prop으로 넘길 수 있도록 준비
  const token = location.state?.token ?? 25;
  return <PaperDetail paper={paper} token={token} />;
};

export default PaperDetailPage;

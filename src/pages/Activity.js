import React, { useState, useEffect } from "react";
import PostForm from "./PostForm";

const STORAGE_KEY = "activity_posts";

function Activity() {
  // localStorage에서 불러오기
  const loadPosts = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {}
    return [];
  };

  const [posts, setPosts] = useState(loadPosts);
  const [showForm, setShowForm] = useState(false);

  // 게시물 변경 시 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  // PostForm에서 등록 시 호출
  const handleSubmit = (formData) => {
    setPosts([
      ...posts,
      {
        id: Date.now(),
        ...formData,
      },
    ]);
    setShowForm(false);
  };

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "40px auto",
        background: "#fff",
        borderRadius: 12,
        boxShadow: "4px 4px 0 #bbb",
        border: "2px solid #222",
        padding: 32,
        overflow: "auto",
        height: "100vh",
      }}
    >
      <h2 style={{ marginBottom: 24 }}>활동 게시판</h2>
      <button
        style={{
          fontSize: 18,
          padding: "10px 24px",
          borderRadius: 24,
          border: "2px solid #222",
          background: "#fff",
          boxShadow: "2px 4px 0 #bbb",
          cursor: "pointer",
          fontWeight: 500,
          marginBottom: 24,
        }}
        onClick={() => setShowForm(true)}
      >
        게시물 추가
      </button>
      {showForm && (
        <PostForm onCancel={() => setShowForm(false)} onSubmit={handleSubmit} />
      )}
      <ul style={{ marginTop: 32 }}>
        {posts.map((post) => (
          <li
            key={post.id}
            style={{ padding: "18px 0", borderBottom: "1px solid #eee" }}
          >
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>
              {post.title}
            </div>
            <div style={{ color: "#888", fontSize: 15, marginBottom: 4 }}>
              카테고리: {post.category} / 태그:{" "}
              {post.tags && post.tags.join(", ")}
            </div>
            <div style={{ fontSize: 15, marginBottom: 4 }}>{post.content}</div>
            {post.file && (
              <div style={{ fontSize: 14, color: "#1ebc7a" }}>
                첨부파일: {post.file.name}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Activity;

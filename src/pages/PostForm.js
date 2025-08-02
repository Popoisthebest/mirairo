import React, { useRef, useState } from "react";
import { Editor } from "@toast-ui/react-editor";
import "@toast-ui/editor/dist/toastui-editor.css";

const categories = [
  { label: "과탐", value: "science" },
  { label: "자연", value: "nature" },
  { label: "인문", value: "humanities" },
  { label: "상경", value: "business" },
  { label: "공학", value: "engineering" },
  { label: "SW", value: "sw" },
  { label: "예체능", value: "arts" },
  { label: "기타", value: "etc" },
];

const PostForm = ({ onCancel, onSubmit }) => {
  const fileInputRef = useRef();
  const editorRef = useRef();
  const [selectedCategory, setSelectedCategory] = useState("science");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState("");

  const handleTagKeyDown = (e) => {
    if ((e.key === "Enter" || e.key === ",") && tagInput.trim()) {
      e.preventDefault();
      const value = tagInput.trim();
      if (!tags.includes(value)) {
        setTags([...tags, value]);
      }
      setTimeout(() => setTagInput(""), 0);
    } else if (e.key === "Backspace" && !tagInput && tags.length) {
      setTags(tags.slice(0, -1));
    }
  };

  const removeTag = (removeIdx) => {
    setTags(tags.filter((_, idx) => idx !== removeIdx));
  };

  // 폼 제출 핸들러
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const content = editorRef.current?.getInstance().getMarkdown() || "";
    if (onSubmit) {
      onSubmit({
        category: selectedCategory,
        title,
        tags,
        content,
        file: selectedFile,
      });
    }
  };

  return (
    <form
      style={{
        maxWidth: 900,
        margin: "0 auto",
        background: "#fff",
        border: "1.5px solid #bdbdbd",
        borderRadius: 8,
        padding: 32,
        boxSizing: "border-box",
        textAlign: "left",
      }}
      onSubmit={handleSubmit}
    >
      {/* 카테고리 선택 */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
        <div
          style={{
            fontWeight: 700,
            background: "#f5f5f5",
            border: "1.5px solid #e0e0e0",
            borderRadius: 4,
            padding: "10px 24px",
            marginRight: 12,
            fontSize: 18,
            minWidth: 80,
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          게시물
        </div>
        <div
          style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            flex: 1,
            minWidth: 0,
            alignItems: "center",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelectedCategory(cat.value)}
              style={{
                fontWeight: 600,
                fontSize: 17,
                border: "none",
                background:
                  selectedCategory === cat.value ? "#232e6b" : "transparent",
                color: selectedCategory === cat.value ? "#fff" : "#444",
                borderRadius: 24,
                padding:
                  selectedCategory === cat.value ? "6px 18px" : "6px 12px",
                boxShadow:
                  selectedCategory === cat.value ? "0 2px 8px #e0e0e0" : "none",
                outline:
                  selectedCategory === cat.value ? "2px solid #232e6b" : "none",
                display: "flex",
                alignItems: "center",
                gap: 4,
                cursor: "pointer",
                whiteSpace: "nowrap",
                marginBottom: 4,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
      {/* 제목 */}
      <div style={{ marginBottom: 22 }}>
        <label style={{ fontWeight: 600, display: "block", marginBottom: 12 }}>
          제목
        </label>
        <input
          type="text"
          placeholder="제목을 입력해 주세요."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            fontSize: 18,
            padding: 10,
            borderRadius: 4,
            border: "1px solid #bbb",
            marginTop: 0,
          }}
        />
      </div>
      {/* 태그 입력 */}
      <div style={{ marginBottom: 22 }}>
        <label style={{ fontWeight: 600, display: "block", marginBottom: 12 }}>
          태그
        </label>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            border: "1px solid #bbb",
            borderRadius: 4,
            padding: 10,
            minHeight: 40,
            background: "#fafbfc",
          }}
        >
          {tags.map((tag, idx) => (
            <span
              key={tag}
              style={{
                background: "#e0e7ff",
                color: "#232e6b",
                borderRadius: 12,
                padding: "4px 12px",
                fontSize: 15,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(idx)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#888",
                  cursor: "pointer",
                  fontSize: 15,
                  marginLeft: 2,
                }}
              >
                ×
              </button>
            </span>
          ))}
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="태그를 입력 후 Enter"
            style={{
              border: "none",
              outline: "none",
              fontSize: 15,
              minWidth: 80,
              background: "transparent",
            }}
          />
        </div>
      </div>
      {/* 내용 */}
      <div style={{ marginBottom: 22 }}>
        <label style={{ fontWeight: 600, display: "block", marginBottom: 12 }}>
          내용
        </label>
        <Editor
          ref={editorRef}
          initialValue="내용을 입력해 주세요."
          previewStyle="tab"
          height="320px"
          initialEditType="wysiwyg"
          toolbarItems={[
            ["heading", "bold", "italic", "strike"],
            ["hr", "quote"],
            ["ul", "ol", "task", "indent", "outdent"],
            ["table", "image", "link", "code", "codeblock"],
            ["scrollSync"],
          ]}
        />
      </div>
      {/* 파일 첨부 */}
      <div style={{ marginBottom: 22 }}>
        <label style={{ fontWeight: 600, display: "block", marginBottom: 12 }}>
          파일 첨부
        </label>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <label
            htmlFor="file-upload"
            style={{
              display: "inline-block",
              padding: "8px 24px",
              background: "#232e6b",
              color: "#fff",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 15,
              border: "none",
              boxShadow: "0 2px 8px #e0e0e0",
            }}
          >
            파일 선택
            <input
              id="file-upload"
              ref={fileInputRef}
              type="file"
              style={{ display: "none" }}
              onChange={(e) => setSelectedFile(e.target.files[0])}
            />
          </label>
          <span style={{ fontSize: 15, color: "#232e6b", fontWeight: 500 }}>
            {selectedFile ? selectedFile.name : "선택된 파일 없음"}
          </span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
        <button
          type="button"
          onClick={onCancel}
          style={{
            fontSize: 16,
            padding: "8px 24px",
            borderRadius: 6,
            border: "1.5px solid #bbb",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          취소
        </button>
        <button
          type="submit"
          style={{
            fontSize: 16,
            padding: "8px 24px",
            borderRadius: 6,
            border: "1.5px solid #222",
            background: "#222",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          등록
        </button>
      </div>
    </form>
  );
};

export default PostForm;

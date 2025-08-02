import React from "react";
import "./Header.css";
import logo from "../assets/logo/mirairo_logo.svg";
import searchIcon from "../assets/icon/search_icon.svg";

const menuItems = ["홈", "활동", "구인", "광장", "토큰", "랭킹", "상점"];

const Header = () => {
  return (
    <header className="header">
      <img src={logo} alt="미래로 로고" className="header-logo" />
      <nav className="header-menu">
        {menuItems.map((item, idx) => (
          <span key={item} className="header-menu-item">
            {item}
          </span>
        ))}
      </nav>
      <div className="header-search">
        <select className="header-search-category">
          <option>전체</option>
        </select>
        <span className="header-search-divider" />
        <input
          className="header-search-input"
          placeholder="키워드를 입력해주세요"
        />
        <button className="header-search-btn">
          <img src={searchIcon} alt="검색" style={{ width: 35, height: 35 }} />
        </button>
      </div>
      <button className="header-login-btn">로그인</button>
    </header>
  );
};

export default Header;

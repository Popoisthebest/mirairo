import React from "react";
import { NavLink } from "react-router-dom";
import "./Menu.css";

const menus = [
  { label: "홈", path: "/" },
  { label: "활동", path: "/activity" },
  { label: "구인", path: "/recruit" },
  { label: "광장", path: "/square" },
  { label: "토큰", path: "/token" },
  { label: "랭킹", path: "/ranking" },
  { label: "상점", path: "/store" },
];

const Menu = () => {
  return (
    <nav className="menu">
      {menus.map((menu) => (
        <NavLink
          key={menu.label}
          to={menu.path}
          className={({ isActive }) => `menu-btn${isActive ? " active" : ""}`}
          end={menu.path === "/"}
        >
          {menu.label}
        </NavLink>
      ))}
    </nav>
  );
};

export default Menu;

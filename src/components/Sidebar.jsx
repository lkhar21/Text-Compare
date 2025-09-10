import React from "react";
import { Mic, FileText } from "lucide-react"; 
import SoundBarsIcon from "./icons/SoundBarsIcon";
import SpellCheckIcon from "./icons/SpellCheckIcon";
import CompareTextIcon from "./icons/CompareTextIcon"; 
import logo from "../assets/logo.png";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      {/* ლოგო ზემოთ */}
      <div className="logo-box">
        <img src={logo} alt="Logo" className="logo-img" />
        <span className="logo-text">ENAGRAM</span>
      </div>

      {/* მენიუ */}
      <nav className="menu">
        <ul>
          <li className="menu-item">
            <span className="icon"><SpellCheckIcon size={24} /></span>
            <span className="label">მართლმწერი</span>
          </li>

          <li className="menu-item">
            <span className="icon"><CompareTextIcon size={24} /></span>
            <span className="label">ტექსტის შედარება</span>
          </li>

          <li className="menu-item">
            <span className="icon"><Mic size={20} /></span>
            <span className="label">ხმა → ტექსტი</span>
          </li>

          <li className="menu-item">
            <span className="icon"><SoundBarsIcon size={22} /></span>
            <span className="label">ტექსტი → ხმა</span>
          </li>

          <li className="menu-item">
            <span className="icon"><FileText size={20} /></span>
            <span className="label">PDF კონვერტაცია</span>
          </li>
        </ul>
      </nav>

      {/* იუზერის ინფორმაცია ქვემოთ */}
      <div className="user-info">
        <div className="sidebar-circle">ლ</div>
        <span>ლუკა ხარბედია</span>
      </div>
    </aside>
  );
}

export default Sidebar;
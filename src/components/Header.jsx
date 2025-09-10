import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      {/* მარცხენა ნაწილი */}
      <div className="controls">
        <select className="dropdown">
          <option>ქართული</option>
          <option>English</option>
          <option>Русский</option>
        </select>

        <label className="checkbox-label">
          <input type="checkbox" className="checkbox" />
          ფორმატის შენარჩუნება
        </label>
      </div>

      {/* შენი არსებული ღილაკი */}
      <button className="add-btn">
        <span className="circle">+</span>
        ახლის გახსნა
      </button>
    </header>
  );
}

export default Header;

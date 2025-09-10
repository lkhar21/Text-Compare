import React from "react";
import "./CompareButton.css";

function CompareButton({ onClick }) {
  return (
    <button className="compare-btn" onClick={onClick}>
      შედარება
    </button>
  );
}

export default CompareButton;

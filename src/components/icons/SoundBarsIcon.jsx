import React from "react";

function SoundBarsIcon({ size = 20, color = "white" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" y1="14" x2="4" y2="21" strokeWidth="3"/>
      <line x1="10" y1="10" x2="10" y2="26" strokeWidth="3"/>
      <line x1="16" y1="15" x2="16" y2="30" strokeWidth="3"/>
      <line x1="22" y1="12" x2="22" y2="24" strokeWidth="3"/>
      <line x1="28" y1="17" x2="28" y2="22" strokeWidth="3"/>
    </svg>
  );
}

export default SoundBarsIcon;

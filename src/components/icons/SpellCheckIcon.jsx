// src/components/icons/SpellCheckIcon.jsx
import React from "react";

export default function SpellCheckIcon({ size = 24, color = "white" }) {

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
  
      <text
        x="10"
        y="10"                 
        textAnchor="middle"
        fontSize="8"           
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
        fill={color}
      >
        ABC
      </text>

   
      <path
        d="M9 18 L13 22 L23 12"
        stroke={color}
        strokeWidth="2.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

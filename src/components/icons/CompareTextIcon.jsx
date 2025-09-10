
import React from "react";

export default function CompareTextIcon({ size = 24, color = "white" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <text
        x="12"
        y="8.5"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
        fill={color}
      >
        Aa
      </text>
      <rect x="4" y="13.5" width="16" height="1.6" rx="0.5" fill={color} />
      <rect x="4" y="16.2" width="12" height="1.6" rx="0.5" fill={color} />
    </svg>
  );
}

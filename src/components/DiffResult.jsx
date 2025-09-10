import React from "react";
import "./DiffResult.css";

function DiffResult({ sourceText, targetText }) {
  // უბრალოდ სიტყვებით შევადარებთ
  const sourceWords = sourceText.split(/\s+/);
  const targetWords = targetText.split(/\s+/);

  const maxLength = Math.max(sourceWords.length, targetWords.length);
  const result = [];

  for (let i = 0; i < maxLength; i++) {
    const s = sourceWords[i] || "";
    const t = targetWords[i] || "";

    if (s && !t) {
      result.push(<span key={i} className="removed">{s} </span>);
    } else if (!s && t) {
      result.push(<span key={i} className="added">{t} </span>);
    } else if (s !== t) {
      result.push(<span key={i} className="removed">{s} </span>);
      result.push(<span key={i + "_add"} className="added">{t} </span>);
    } else {
      result.push(<span key={i}>{s} </span>);
    }
  }

  return <div className="diff-result">{result}</div>;
}

export default DiffResult;

import React from "react";
import "./DiffEditor.css";

function DiffEditor({ sourceText, setSourceText, targetText, setTargetText }) {
  return (
    <div className="diff-editor">
      <textarea
        placeholder="დასაწყის ტექსტი..."
        value={sourceText}
        onChange={(e) => setSourceText(e.target.value)}
      />
      <span className="arrow">↔</span>
      <textarea
        placeholder="დასამატებელი ტექსტი..."
        value={targetText}
        onChange={(e) => setTargetText(e.target.value)}
      />
    </div>
  );
}

export default DiffEditor;

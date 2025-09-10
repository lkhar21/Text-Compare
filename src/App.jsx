import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DiffEditor from "./components/DiffEditor";
import CompareButton from "./components/CompareButton";
import DiffResult from "./components/DiffResult";
import "./App.css";

function App() {
  const [sourceText, setSourceText] = useState("");
  const [targetText, setTargetText] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleCompare = () => {
    setShowResult(true);
  };

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Header />
        <DiffEditor
          sourceText={sourceText}
          setSourceText={setSourceText}
          targetText={targetText}
          setTargetText={setTargetText}
        />
        <div className="compare-btn-wrapper">
          <CompareButton onClick={handleCompare} />
        </div>
        {showResult && <DiffResult sourceText={sourceText} targetText={targetText} />}
      </div>
    </div>
  );
}

export default App;

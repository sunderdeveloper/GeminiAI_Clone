import { createContext, useState } from "react";
import ai from "../config/gemini.js";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [recentPrompts, setRecentPrompts] = useState("");
  const [prevResult, setPrevresult] = useState([]);
  const [resultData, setResultData] = useState("");

  const runPrompt = async () => {
    const query = input;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
    });

    setShowResult(true);
    setLoading(true);
    const result = response.text;
    setResultData(result);
    setInput("");
  };

  const contextValue = {
    input,
    setInput,
    runPrompt,
    loading,
    setLoading,
    showResult,

    recentPrompts,
    setRecentPrompts,
    prevResult,
    setPrevresult,
    resultData,
    setResultData,
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;

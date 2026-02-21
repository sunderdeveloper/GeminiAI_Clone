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
    setShowResult(true);
    setResultData("");
    setLoading(true);
     
    setRecentPrompts(input)
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: input,
    });
    
    
    
     
    const result = response.text;
    setResultData(result);
    // setLoading(false);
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

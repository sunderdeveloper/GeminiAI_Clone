import React, { useContext } from "react";
import "./Body.css";
import { RiSparkling2Fill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import gemini_icon from "../assets/gemini-icon.jpeg";
import { FaPlus } from "react-icons/fa6";
import { MdOutlineTune } from "react-icons/md";
import { FaMicrophone } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import { Context } from "./Context";
import ReactMarkdown from "react-markdown";

const Body = () => {
  const {
    input,
    setInput,
    runPrompt,
    showResult,
    resultData,
    recentPrompts,
    loading,
  } = useContext(Context);
  return (
    <div className="MainContainer">
      <div className="navTop">
        <h4>Gemini</h4>
        <div className="profile">
          <div className="upgrade">
            <RiSparkling2Fill />
            <p>Upgrade to Google AI Plus</p>
          </div>
          <div className="profile-icon">
            <FaUser />
          </div>
        </div>
      </div>
      <div className="mainInputSection">
        {!showResult ? (
          <>
            <div className="introText">
              <div className="hi_text">
                <img src={gemini_icon} alt="" />
                <p>Hi Dev</p>
              </div>
              <h3>Where should we start?</h3>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <div className="profile-icon">
                <FaUser />
              </div>
              <p>{recentPrompts}</p>
            </div>
            {loading ? (
              <div className="loading">
                <div className="loading-items"></div>
                <div className="loading-items"></div>
              </div>
            ) : (
              <div className="resultData">
                <img src={gemini_icon} alt="" className="gemini-icon" />
                <div>
                  <ReactMarkdown>{resultData}</ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="mainInputBox">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Ask Gemini 3"
          />
          <div className="tools">
            <div className="toolsBox">
              <FaPlus className="plus" />
              <p className="toolTxt">
                <MdOutlineTune /> Tools
              </p>
            </div>
            <div className="sendIcons">
              <FaMicrophone className="send_icon" />
              <IoSend onClick={() => runPrompt()} className="send_icon" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;

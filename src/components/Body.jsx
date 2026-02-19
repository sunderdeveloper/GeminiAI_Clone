import React from "react";
import "./Body.css";
import { RiSparkling2Fill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import gemini_icon from "../assets/gemini-icon.jpeg";
import { FaPlus } from "react-icons/fa6";
import { MdOutlineTune } from "react-icons/md";
import { FaMicrophone } from "react-icons/fa";
import { IoSend } from "react-icons/io5";

const Body = () => {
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
        <div className="introText">
          <div className="hi_text">
            <img src={gemini_icon} alt="" />
            <p>Hi Dev</p>
          </div>
          <h3>Where should we start?</h3>
        </div>
        <div className="mainInputBox">
          <input type="text" placeholder="Ask Gemini 3" />
          <div className="tools">
            <div className="toolsBox">
              <FaPlus />
              <p>
                <MdOutlineTune /> Tools
              </p>
            </div>
            <div className="sendIcons">
              <FaMicrophone />
              <IoSend />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;

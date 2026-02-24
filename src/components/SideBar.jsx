import React, { useContext, useState } from "react";
import "./sidebar.css";
import { IoIosMenu, IoIosSearch, IoIosSettings } from "react-icons/io";
import { BsChatLeft } from "react-icons/bs";
import { Context } from "./Context";

const SideBar = () => {
  const [expanded, setExpanded] = useState(false);

  const { prevResult, newChat } = useContext(Context);

  return (
    <div>
      <div className={expanded ? "sideBar" : "sideBar_collapse"}>
        <div className="side-bar-top">
          <div className="menu-box">
            <IoIosMenu
              className="img"
              onClick={() => setExpanded((prev) => !prev)}
            />
            {expanded ? <IoIosSearch className="img" /> : null}
          </div>
          <div className="new-chat" onClick={() => newChat()}>
            <BsChatLeft />
            {expanded ? <p>New chat</p> : null}
          </div>
          {expanded ? (
            <>
              <div className="recent-chats">
                <h3>Chats</h3>
                {prevResult.map((item, index) => {
                  return <p key={index}>{item.slice(0, 25)} ....</p>;
                })}
              </div>
            </>
          ) : null}
        </div>
        <div className="side-bar-bottom">
          <div className="help">
            <IoIosSettings className="img" />
            {expanded ? <p>Settings & help</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;

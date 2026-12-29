import React, { useContext, useEffect, useState } from "react";
import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { RingLoader } from "react-spinners";

export default function ChatWindow() {
  const { prompt, setPrompt, reply, setReply, currThreadId, setCurrThreadId, prevChats, setPrevChats, setNewChat} =
    useContext(MyContext);

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const getReply = async () => {
    setLoading(true);
    setNewChat(false);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        threadId: currThreadId,
        message: prompt,
      }),
    };

    try {
      const response = await fetch("http://localhost:8080/api/chat", options);
      const res = await response.json();
      console.log(res);
      setReply(res.reply);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  //Append new chat to the prev chat
  useEffect(()=>{
    if(prompt && reply){
      setPrevChats((prevChats)=>(
        [...prevChats, {
          role: "user",
          content: prompt
        },{
          role: "assistant",
          content: reply
        }
        ]
      ))
    }

    setPrompt("");
  },[reply]);

  const handleProfileClick = () => {
    setIsOpen(!isOpen);
  }

  return (
    <div className="chatWindow">
      <div className="navbar">
        <span>
          Sage AI <i className="fa-solid fa-angle-down"></i>
        </span>
        <div className="userIconDiv">
          <span className="userIcon" onClick={handleProfileClick}>
            <i className="fa-solid fa-user"></i>
          </span>
        </div>
      </div>
      {
        isOpen && 
        <div className="dropDown">
          <div className="dropDownItem"><i className="fa-solid fa-gear"></i> Settings</div>
          <div className="dropDownItem"><i className="fa-solid fa-cloud-arrow-up"></i> Upgrade Plan</div>
          <div className="dropDownItem"><i className="fa-solid fa-arrow-right-from-bracket"></i> Log out</div>
        </div>
      }

      <Chat></Chat>

      <RingLoader color="#fff" loading={loading}>
      </RingLoader>
     
      <div className="chatInput">
        <div className="inputBox">
          <input
            placeholder="Ask anything"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e)=> e.key === 'Enter' ? getReply() : ''}
            
          ></input>
          <div
            id="submit"
            onClick={() => {
              getReply();
            }}
          >
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>
        <p className="info">
          Sage AI can make mistake. Check important info. See Cookie
          Preferences.
        </p>
      </div>
    </div>
  );
}

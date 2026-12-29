import './Chat.css';
import {useContext, useEffect, useState} from 'react'
import { MyContext } from './MyContext.jsx';
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css"

export default function Chat() {
  const {newChat, prevChats, reply} = useContext(MyContext);
  const [lastReply, setLastReply] = useState(null);

  useEffect(()=>{
    if(reply === null){
      setLastReply(null);
      return;
    }
    if(!prevChats?.length) return;
    const content = reply.split(" "); //individual words

    let idx = 0;

    const interval = setInterval(() => {
      setLastReply(content.slice(0,idx+1).join(" "));

      idx++;
      if(idx >= content.length) clearInterval(interval);
    },40);

    return () => clearInterval(interval);

  },[prevChats, reply])

  return (
    <>
    {newChat && <h1>Where should we begin?</h1>}
    <div className="chats">
      {
        prevChats?.slice(0, -1).map((chat, idx)=>
          <div className={chat.role === "user" ? "userDiv" : "sageDiv"} key={idx}>
            {
              chat.role === "user" ? 
              <p className="userMessage">{chat.content}</p> :
              <ReactMarkdown rehypePlugins={rehypeHighlight}>{chat.content}</ReactMarkdown> 
            }
          </div>
        )
      }
      {
        prevChats.length > 0 && (
          <>
          {
            lastReply !== null ? (
              <div className="sageDiv" key={"typing"}>
                <ReactMarkdown rehypePlugins={rehypeHighlight}>{lastReply}</ReactMarkdown> 
              </div>
            ) : (
              <div className="sageDiv" key={"typing"}>
                <ReactMarkdown rehypePlugins={rehypeHighlight}>{prevChats[prevChats.length - 1].content}</ReactMarkdown> 
              </div>
            )
          }
          </>
        )
      }
    </div>
    </>
  )
}

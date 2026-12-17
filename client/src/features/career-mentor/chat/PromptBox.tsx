import React, { useState, type Dispatch, type SetStateAction } from 'react';
import { useNavigate } from "react-router-dom";
import { createChat, sendPrompt as apiSendPRrompt } from '../../../api/chat.api';
import { Mic, Plus, ArrowUp } from "lucide-react";
import axios from 'axios';


interface PromptBoxProps {
  setNewReply: Dispatch<SetStateAction<string>>;
  setChatError: Dispatch<SetStateAction<string | null>>;
  setNewMessage: Dispatch<SetStateAction<string>>;
  chatId: string;
  hasMessages: boolean;
  setHasMessages: Dispatch<SetStateAction<boolean>>;
}
export const PromptBox: React.FC<PromptBoxProps> = ({ setNewReply, setChatError, setNewMessage, chatId }) => {

  const navigate = useNavigate();
  const [prompt, setPrompt] = useState<string>("");

  const sendPrompt = async () => {
    if (prompt.length === 0) return;
    try {
      let conv = null;
      const aiPrompt = prompt;
      setPrompt("");
      setNewMessage(aiPrompt);
      // setHasMessages(true);
      if (chatId.length === 0) {
        let chatDetails = null;
        try {
          chatDetails = await createChat(aiPrompt);
        } catch (err: unknown) {
          if (axios.isAxiosError(err) && err.response?.status === 429) {
            setChatError("Sorry we are experiencing trouble responding, please try again later");
            return;
          }
          // else if (axios.isAxiosError(err) && err.response?.status === 401) {
          //   const chatData = await apiSendPRrompt(conv ?? chatId, aiPrompt);
          //   setNewReply(chatData?.aiResponse || null);
          //   return;
          // }
          console.error(err);
        }
        if (chatDetails.persisted) {
          conv = chatDetails.chatId;
          navigate(`/career-mentor/${chatDetails.chatId}`, {
            state: {
              pendingMessage: aiPrompt
            }
          });
          const chatData = await apiSendPRrompt(conv ?? chatId, aiPrompt);
          setNewReply(chatData?.aiResponse || null);
          return;
        }
        // setNewMessage(aiPrompt);
        // setHasMessages(true);
      }
      const chatData = await apiSendPRrompt(conv ?? chatId, aiPrompt);
      setNewReply(chatData?.aiResponse || null);
    } catch (err: any) {

      console.error(err);

      if (err?.response?.status === 429) {

        setChatError(
          "The AI request limit has been reached. Please try again later."
        );

      } else if (err?.response?.status === 403) {

        setNewReply(err?.response?.data?.aiResponse || "");
      } else {

        setChatError(
          "Something went wrong while generating the response. Please try again."
        );
      }
    }

  }

  return (
    <div className="border-t border-slate-200/60 bg-white/75 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
      <div className="mx-auto max-w-[850px] rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_8px_30px_rgba(31,41,75,.08)] transition-all focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-white/10 dark:bg-slate-900">
        <textarea
          value={prompt}
          autoFocus
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendPrompt();
            }
          }}
          className="w-full resize-none bg-transparent p-2 text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          placeholder="Ask Career Mentor anything..."
          rows={1}
        />
        <div className="flex items-center justify-between border-t border-slate-100 px-2 pt-2 dark:border-white/10">
          <div className="flex gap-2 text-gray-400">
            {/* Placeholder for Upload/Voice icons */}
            <span className="text-xs"><Plus /></span>
            <span className="text-xs"><Mic /></span>
          </div>
          <button
            onClick={sendPrompt}
            className="common-btn cursor-pointer rounded-xl px-3 py-2 text-sm font-medium">
            <ArrowUp />
          </button>
        </div>
      </div>
    </div>
  );
};

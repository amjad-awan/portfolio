
"use client";

import React, { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  FaWhatsapp,
  FaRobot,
  FaPaperPlane,
  FaTimes,
} from "react-icons/fa";

import { MdChatBubbleOutline, MdClose } from "react-icons/md";
import { AiService } from "@/services/aiService";

interface Message {
  type: "bot" | "user";
  text: string;
}

const initialMessage: Message = {
  type: "bot",
  text: "Hey there! 👋 I'm Amjad's AI assistant. I can help you explore his experience, technical skills, projects, and services. What would you like to know?",
};

const quickQuestions = [
  "What technologies does Amjad use?",
  "Show me some projects",
  "How can we work together?",
];

const FloatingChatButton: React.FC = () => {
  const [menuExpanded, setMenuExpanded] = useState(false);
  const [aiChatActive, setAiChatActive] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [chatHistory, setChatHistory] = useState<Message[]>([
    initialMessage,
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const phoneNumber = "923027543636";
  const whatsAppMessage = "Hello! I want to discuss a project.";

  const whatsAppUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsAppMessage
  )}`;

  // Scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [chatHistory, isLoading]);

  // Focus input when chat opens
  useEffect(() => {
    if (!aiChatActive) return;

    const timeout = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [aiChatActive]);

  // Close menu/chat with Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAiChatActive(false);
        setMenuExpanded(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const openAiChat = () => {
    setMenuExpanded(false);
    setAiChatActive(true);
  };

  const toggleLauncher = () => {
    if (aiChatActive) {
      setAiChatActive(false);
      return;
    }

    setMenuExpanded((prev) => !prev);
  };

  // Send message to AI
  const handleSend = async (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();

    const message = userInput.trim();

    if (!message || isLoading) return;

    setChatHistory((prev) => [
      ...prev,
      { type: "user", text: message },
    ]);

    setUserInput("");
    setIsLoading(true);

    try {
      const data = await AiService.chat(message);

      setChatHistory((prev) => [
        ...prev,
        {
          type: "bot",
          text:
            data?.answer ||
            "I couldn't generate a response. Please try again.",
        },
      ]);
    } catch (error) {
      console.error("AI Chat Error:", error);

      setChatHistory((prev) => [
        ...prev,
        {
          type: "bot",
          text: "I'm having trouble connecting right now. You can reach Amjad directly through WhatsApp instead.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Add quick question to input
  const handleQuickQuestion = (question: string) => {
    setUserInput(question);
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[100] flex flex-col items-end gap-4 font-primary">

      {/* AI CHAT WINDOW */}
      {aiChatActive && (
        <div
          role="dialog"
          aria-label="Chat with Amjad's AI assistant"
          aria-modal="false"
          className="w-[calc(100vw-40px)] sm:w-[390px] h-[min(590px,calc(100dvh-110px))] min-h-[380px] flex flex-col overflow-hidden rounded-2xl border border-[#333f4d]/70 animate-fadeInRight"
          style={{
            backgroundColor: "#09101a",
            boxShadow:
              "0 20px 80px rgba(0,0,0,0.65), 0 0 30px rgba(85,230,165,0.05)",
          }}
        >

          {/* HEADER */}
          <div className="relative flex items-center justify-between p-5 border-b border-[#333f4d]/50">

            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#55e6a5] to-transparent" />

            <div className="flex items-center gap-3">

              <div className="relative w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-[#55e6a5] text-[#02050a] shadow-lg shadow-[#55e6a5]/10">
                <FaRobot size={23} />

                <span className="absolute -right-1 -bottom-1 w-3 h-3 rounded-full border-2 border-[#09101a] bg-[#55e6a5]" />
              </div>

              <div>
                <h3 className="text-white font-semibold text-sm">
                  Amjad's AI Assistant
                </h3>

                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#55e6a5]" />
                  <span className="text-[11px] text-[#a2a2a2]">
                    Here to help you
                  </span>
                </div>
              </div>

            </div>

            <button
              onClick={() => setAiChatActive(false)}
              aria-label="Close chat"
              className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-[#a2a2a2] hover:text-white hover:bg-[#333f4d]/50 transition-all duration-300"
            >
              <FaTimes size={16} />
            </button>

          </div>

          {/* CHAT INTRO */}
          <div className="px-5 pt-4 pb-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#55e6a5]/20 bg-[#55e6a5]/[0.06]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#55e6a5]" />

              <span className="text-[10px] text-[#55e6a5] font-semibold tracking-wider uppercase">
                Portfolio assistant
              </span>
            </div>
          </div>

          {/* MESSAGES */}
          <div
            className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-5"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "#333f4d transparent",
            }}
            aria-live="polite"
            aria-relevant="additions"
          >
            {chatHistory.map((msg, index) => {
              const isUser = msg.type === "user";

              return (
                <div
                  key={index}
                  className={`flex items-end gap-2.5 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center bg-[#141c27] text-[#55e6a5]">
                      <FaRobot size={15} />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] px-4 py-3 text-[13px] leading-[1.7] whitespace-pre-wrap break-words ${
                      isUser
                        ? "rounded-2xl rounded-br-sm"
                        : "rounded-2xl rounded-bl-sm border border-[#333f4d]/40"
                    }`}
                    style={{
                      backgroundColor: isUser ? "#55e6a5" : "#141c27",
                      color: isUser ? "#02050a" : "#ffffff",
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {/* LOADING INDICATOR */}
            {isLoading && (
              <div className="flex items-end gap-2.5">

                <div className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center bg-[#141c27] text-[#55e6a5]">
                  <FaRobot size={15} />
                </div>

                <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#141c27] border border-[#333f4d]/40">
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((item) => (
                      <span
                        key={item}
                        className="w-1.5 h-1.5 rounded-full bg-[#55e6a5] animate-bounce"
                        style={{
                          animationDelay: `${item * 150}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* QUICK QUESTIONS */}
            {chatHistory.length === 1 && !isLoading && (
              <div className="ml-10 mt-1">

                <p className="text-[10px] uppercase tracking-wider text-[#a2a2a2]/70 mb-3">
                  Try asking
                </p>

                <div className="flex flex-col items-start gap-2">
                  {quickQuestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => handleQuickQuestion(question)}
                      className="text-left text-[11px] px-3 py-2 rounded-lg border border-[#333f4d]/70 bg-[#141c27]/50 text-[#a2a2a2] hover:border-[#55e6a5]/60 hover:text-[#55e6a5] hover:bg-[#55e6a5]/[0.04] transition-all duration-300"
                    >
                      {question}
                    </button>
                  ))}
                </div>

              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* INPUT AREA */}
          <div className="p-4 border-t border-[#333f4d]/50">

            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 p-1.5 pl-4 rounded-xl border border-[#333f4d]/70 bg-[#02050a] focus-within:border-[#55e6a5]/60 transition-colors"
            >
              <input
                ref={inputRef}
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask me anything..."
                disabled={isLoading}
                aria-label="Your message"
                className="flex-1 min-w-0 bg-transparent outline-none text-sm text-white placeholder:text-[#a2a2a2]/50 py-2 disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={!userInput.trim() || isLoading}
                aria-label="Send message"
                className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center bg-[#55e6a5] text-[#02050a] hover:scale-105 transition-all duration-300 disabled:opacity-30 disabled:hover:scale-100"
              >
                <FaPaperPlane size={15} />
              </button>
            </form>

            <p className="text-center text-[10px] text-[#a2a2a2]/50 mt-3">
              AI-powered assistance · Built for exploring Amjad's portfolio
            </p>

          </div>

        </div>
      )}

      {/* CONTACT ACTIONS */}
      {menuExpanded && !aiChatActive && (
        <div className="flex flex-col items-end gap-3 animate-fadeInUp">

          {/* AI OPTION */}
          <div className="flex items-center gap-3 group">

            <span className="px-3 py-2 rounded-lg bg-[#09101a] border border-[#333f4d]/70 text-white text-xs opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-xl">
              Chat with AI assistant
            </span>

            <button
              onClick={openAiChat}
              aria-label="Open AI assistant"
              className="w-[52px] h-[52px] rounded-xl flex items-center justify-center bg-[#09101a] border border-[#333f4d]/70 text-[#55e6a5] shadow-xl hover:border-[#55e6a5] hover:-translate-y-1 transition-all duration-300"
            >
              <FaRobot size={22} />
            </button>

          </div>

          {/* WHATSAPP OPTION */}
          <div className="flex items-center gap-3 group">

            <span className="px-3 py-2 rounded-lg bg-[#09101a] border border-[#333f4d]/70 text-white text-xs opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-xl">
              Discuss a project on WhatsApp
            </span>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact on WhatsApp"
              className="w-[52px] h-[52px] rounded-xl flex items-center justify-center bg-[#09101a] border border-[#333f4d]/70 text-[#25D366] shadow-xl hover:border-[#25D366] hover:-translate-y-1 transition-all duration-300"
            >
              <FaWhatsapp size={24} />
            </a>

          </div>

        </div>
      )}

      {/* MAIN FLOATING BUTTON */}
      <div className="relative">

        {!menuExpanded && !aiChatActive && (
          <span className="absolute inset-0 rounded-2xl bg-[#55e6a5] animate-ping opacity-20" />
        )}

        <button
          onClick={toggleLauncher}
          aria-label={
            aiChatActive || menuExpanded
              ? "Close contact menu"
              : "Open contact options"
          }
          aria-expanded={menuExpanded || aiChatActive}
          className="relative w-[62px] h-[62px] rounded-2xl flex items-center justify-center bg-[#55e6a5] text-[#02050a] shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 z-10"
          style={{
            boxShadow: "0 8px 35px rgba(85,230,165,0.25)",
          }}
        >
          <span
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              menuExpanded || aiChatActive
                ? "rotate-90 opacity-0 scale-50"
                : "rotate-0 opacity-100 scale-100"
            }`}
          >
            <MdChatBubbleOutline size={28} />
          </span>

          <span
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              menuExpanded || aiChatActive
                ? "rotate-0 opacity-100 scale-100"
                : "-rotate-90 opacity-0 scale-50"
            }`}
          >
            <MdClose size={29} />
          </span>
        </button>

      </div>
    </div>
  );
};

export default FloatingChatButton;

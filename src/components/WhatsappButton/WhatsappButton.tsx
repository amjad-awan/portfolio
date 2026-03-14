"use client";

import React, { useState, useRef, useEffect, ChangeEvent, KeyboardEvent } from "react";
import { FaWhatsapp, FaRobot, FaTimes, FaArrowCircleRight } from "react-icons/fa";
import { MdChatBubble, MdClose } from "react-icons/md";
import { AiService } from "@/services/aiService"; // strongly typed service import

// --- Type Definitions (Interfaces) ---
interface Message {
  type: "bot" | "user";
  text: string;
}

const FloatingChatButton: React.FC = () => {
  // --- STATE MANAGEMENT (Strictly Typed) ---
  const [menuExpanded, setMenuExpanded] = useState<boolean>(false);
  const [aiChatActive, setAiChatActive] = useState<boolean>(false);
  const [userInput, setUserInput] = useState<string>("");
  const [chatHistory, setChatHistory] = useState<Message[]>([
    { 
      type: "bot", 
      text: "Hello! I'm Amjad's AI assistant. Ask me anything about his extensive experience in React, Next.js, Node.js, Nest.js, Express.js, and Laravel. For example, 'Show modern MERN projects'?" 
    }
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // --- WhatsApp Setup ---
  const phoneNumber = "923027543636";
  const whatsAppMessage = "Hello! I want to discuss a project.";
  const whatsAppUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsAppMessage)}`;

  // --- Handlers ---
  const toggleMenu = () => {
    setMenuExpanded((prev) => !prev);
    if (menuExpanded) setAiChatActive(false);
  };

  const openAiChatModule = () => setAiChatActive(true);

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const newHistory: Message[] = [...chatHistory, { type: "user", text: userInput.trim() }];
    setChatHistory(newHistory);
    setUserInput("");
    setIsLoading(true);

    try {
      // --- OPTIMIZED SERVICE CALL ---
      const data = await AiService.chat(userInput.trim());
      setChatHistory((prev) => [...prev, { type: "bot", text: data.answer }]);
    } catch (error) {
      console.error("AI Chat Error:", error);
      setChatHistory((prev) => [...prev, { type: "bot", text: "I'm having trouble connecting to the backend. Please try again or connect via WhatsApp!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => setUserInput(e.target.value);

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    // --- STABLE POSITIONING ---
    // Added explicit 'fixed', right/bottom spacing, and z-index stability
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4" style={{ fontFamily: "var(--primary-font)" }}>
      {/* --- 1. MODAL CHAT MODULE (Anchored Above Trigger) --- */}
      {aiChatActive && (
        <div className="animate-fadeInRight flex flex-col w-[350px] sm:w-[400px] h-[70vh] max-h-[500px] rounded-2xl shadow-3xl overflow-hidden backdrop-blur-lg"
          style={{ backgroundColor: "var(--bg-color)", color: "var(--color-white)", border: "1px solid var(--border-color)" }} >
          
          {/* Header */}
          <div className="flex items-center justify-between p-4 flex-shrink-0" style={{ backgroundColor: "var(--color-primary)", color: "var(--color-black)" }} >
            <div className="flex items-center gap-3">
              <FaRobot size={24} />
              <h3 className="font-bold text-lg">Amjad's MERN Expert AI</h3>
            </div>
            <button onClick={() => setAiChatActive(false)} className="hover:opacity-75"><FaTimes size={20} /></button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin" style={{ color: "var(--body-color)" }}>
            {chatHistory.map((msg, index) => (
              <div key={index} className={`flex gap-3 ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                {msg.type === "bot" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ backgroundColor: "var(--black3)" }}><FaRobot size={18} /></div>
                )}
                <div className={`px-4 py-2 rounded-xl max-w-[75%] text-sm ${msg.type === "user" ? "rounded-br-none" : "rounded-bl-none"}`}
                  style={{ backgroundColor: msg.type === "user" ? "var(--color-primary)" : "var(--gray2-color)", color: msg.type === "user" ? "var(--color-black)" : "var(--color-white)" }} >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--black3)" }}><FaRobot size={18} /></div>
                <div className="px-4 py-2 rounded-xl rounded-bl-none text-sm animate-pulse" style={{ backgroundColor: "var(--gray2-color)", color: "var(--color-white)" }}>Thinking...</div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 flex gap-3 border-t flex-shrink-0" style={{ borderColor: "var(--border-color)" }}>
            <input type="text" value={userInput} onChange={handleInputChange} onKeyPress={handleKeyPress} placeholder="Ask about modern stack projects..."
              className="flex-1 px-4 py-2 rounded-full outline-none text-sm" style={{ backgroundColor: "var(--body-bg)", color: "var(--color-white)", border: "1px solid var(--border-color)" }} />
            <button onClick={handleSend} disabled={isLoading} className="hover:opacity-75 disabled:opacity-50" style={{ color: "var(--color-primary)" }}><FaArrowCircleRight size={30} /></button>
          </div>
        </div>
      )}

      {/* --- 2. FLOATING MENU BUTTONS (Responsive Alignment) --- */}
      {menuExpanded && !aiChatActive && (
        <div className="flex flex-col items-end gap-3 animate-fadeInUp">
          <div className="flex items-center gap-2 group/ai">
            <div className="opacity-0 group-hover/ai:opacity-100 transition text-sm px-3 py-1 rounded-md whitespace-nowrap" style={{ backgroundColor: "var(--black3)", color: "var(--color-white)" }}>Chat with Amjad's MERN AI</div>
            <button onClick={openAiChatModule} className="flex items-center justify-center w-12 h-12 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110"
              style={{ backgroundColor: "var(--gray2-color)", color: "var(--color-white)", boxShadow: "0 0 15px var(--gray2-color)" }} ><FaRobot size={24} /></button>
          </div>

          <div className="flex items-center gap-2 group/wa">
            <div className="opacity-0 group-hover/wa:opacity-100 transition text-sm px-3 py-1 rounded-md whitespace-nowrap" style={{ backgroundColor: "var(--black3)", color: "var(--color-white)" }}>Connect on WhatsApp</div>
            <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110"
              style={{ backgroundColor: "var(--gray2-color)", color: "var(--color-white)", boxShadow: "0 0 15px var(--gray2-color)" }} ><FaWhatsapp size={24} /></a>
          </div>
        </div>
      )}

      {/* --- 3. MAIN TRIGGER BUTTON (Floating add/close) --- */}
      <div className="relative">
        {!menuExpanded && !aiChatActive && (
          <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ backgroundColor: "var(--color-primary)" }} />
        )}
        <button onClick={toggleMenu} className="relative flex items-center justify-center w-16 h-16 rounded-full shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 z-10"
          style={{ backgroundColor: "var(--color-primary)", color: "var(--color-black)", boxShadow: "0 0 20px var(--color-primary)" }} >
          {menuExpanded ? <MdClose size={32} /> : <MdChatBubble size={32} />}
        </button>
        {!menuExpanded && !aiChatActive && (
          <div className="absolute right-20 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition text-sm px-3 py-1 rounded-md whitespace-nowrap" style={{ backgroundColor: "var(--black3)", color: "var(--color-white)" }}>Contact Amjad!</div>
        )}
      </div>
    </div>
  );
};

export default FloatingChatButton;
"use client";

import { useState } from "react";
import { X, Send } from "lucide-react";

// Custom Pixel Art Style Avatar SVG based on user request
const AvatarSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges" className="w-full h-full">
    {/* Transparent background */}

    {/* Hat (Pure White) */}
    <rect x="10" y="2" width="12" height="6" fill="#FFFFFF"/>
    <rect x="14" y="3" width="4" height="2" fill="#9B8CFF"/>

    {/* Hair */}
    <rect x="6" y="6" width="4" height="12" fill="#F4B942"/>
    <rect x="22" y="8" width="4" height="6" fill="#F4B942"/>

    {/* Face */}
    <rect x="10" y="8" width="12" height="10" fill="#F2B8A2"/>

    {/* Eyes (White base + black pupil) */}
    <rect x="12" y="11" width="3" height="3" fill="#FFFFFF"/>
    <rect x="17" y="11" width="3" height="3" fill="#FFFFFF"/>

    <rect x="13" y="12" width="1" height="2" fill="#000000"/>
    <rect x="18" y="12" width="1" height="2" fill="#000000"/>

    {/* Shirt */}
    <rect x="8" y="18" width="16" height="10" fill="#2C2F38"/>

    {/* Arms */}
    <rect x="6" y="20" width="2" height="6" fill="#F2B8A2"/>
    <rect x="24" y="20" width="2" height="6" fill="#F2B8A2"/>

    {/* Outline */}
    <rect x="10" y="2" width="12" height="1" fill="#000000"/>
    <rect x="10" y="28" width="12" height="1" fill="#000000"/>
  </svg>
);

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi there! 🌸 Need help finding the perfect bouquet?" }
  ]);
  const [inputText, setInputText] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { role: "user", text: inputText }]);
    const currentInput = inputText;
    setInputText("");

    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "bot", text: "I'm just a demo bot right now, but I love your choice! 🌷" }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[320px] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-5 duration-300 flex flex-col max-h-[500px]">
          {/* Header */}
          <div className="bg-primary p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center p-1 overflow-hidden backdrop-blur-sm border border-white/30">
                 <AvatarSVG />
              </div>
              <div>
                <h3 className="font-bold text-sm">Florist Assistant</h3>
                <p className="text-xs text-white/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span> Online
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 bg-gray-50 p-4 overflow-y-auto min-h-[300px] space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div 
                  className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === "user" 
                      ? "bg-primary text-white rounded-tr-none" 
                      : "bg-white border border-gray-100 text-gray-700 rounded-tl-none shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input 
              type="text" 
              placeholder="Type a message..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
            />
            <button 
              type="submit"
              className="bg-primary text-white p-2 rounded-lg hover:bg-primary-dark transition disabled:opacity-50"
              disabled={!inputText.trim()}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 overflow-hidden ${
            isOpen ? "bg-white text-gray-500 rotate-90" : "bg-primary text-white"
        }`}
      >
        {isOpen ? (
            <X className="w-6 h-6" />
        ) : (
             <div className="w-full h-full p-2">
                <AvatarSVG />
             </div>
        )}
      </button>
    </div>
  );
}

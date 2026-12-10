"use client";

import React, { useState } from "react";
import { IoArrowForward } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi there! Ask me anything about GDG TSEC." },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "https://gdg-chatbot-1.onrender.com/chat",
        { query: currentInput }
      );
      const botResponse = { sender: "bot", text: response.data };
      setMessages((prev) => [...prev, botResponse]);
    } catch (error) {
      const errorResponse = {
        sender: "bot",
        text: "Sorry, something went wrong. Please try again.",
      };
      setMessages((prev) => [...prev, errorResponse]);
      console.error("Chat API error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        className="btn-water btn-water-lime fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 bg-ink text-paper border border-ink px-4 py-3 rounded-[3px] shadow-[4px_4px_0px_#C6F36B] font-mono text-xs uppercase tracking-wider"
        whileHover={{ y: -2 }}
        whileTap={{ y: 0 }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <span className="w-2 h-2 rounded-full bg-lime border border-ink-solid animate-pulse" />
        <span>{isOpen ? "CLOSE AI" : "ASK GDG"}</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-20 right-5 w-[calc(100%-2.5rem)] max-w-sm h-[58vh] max-h-[480px] bg-paper border border-ink shadow-[6px_6px_0px_var(--theme-shadow-hard)] flex flex-col z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-ink bg-paper-deep">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-lime border border-ink-solid inline-block" />
                <h3 className="font-display font-bold text-sm text-ink tracking-tight">
                  ASK GDG TSEC
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 border border-ink bg-paper hover:bg-lime hover:text-ink-solid flex items-center justify-center text-ink font-mono text-sm leading-none transition-colors"
                aria-label="Close chat panel"
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-paper">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] p-3 text-sm leading-relaxed border border-ink ${
                      msg.sender === "user"
                        ? "bg-ink text-paper"
                        : "bg-paper-deep text-ink"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-paper-deep border border-ink text-ink px-3 py-2 font-mono text-xs flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-ink rounded-full animate-pulse" />
                    <span>THINKING...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <div className="p-3 border-t border-ink bg-paper-deep">
              <form
                onSubmit={handleSendMessage}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask something..."
                  className="w-full bg-paper border border-ink px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:bg-paper-deep"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  className="bg-lime border border-ink p-2.5 text-ink-solid hover:bg-ink hover:text-paper transition-colors disabled:opacity-40"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                >
                  <IoArrowForward size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;

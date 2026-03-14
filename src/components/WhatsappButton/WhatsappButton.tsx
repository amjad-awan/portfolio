"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsappButton = () => {
  const phoneNumber = "923027543636"; // use international format
  const message = "Hello! I want to discuss a project.";

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      
      {/* Ping Animation */}
      <span
        className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
        style={{ backgroundColor: "var(--color-primary)" }}
      />

      {/* Button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-16 h-16 rounded-full shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110"
        style={{
          backgroundColor: "var(--color-primary)",
          color: "var(--color-black)",
          boxShadow: "0 0 20px var(--color-primary)",
        }}
      >
        <FaWhatsapp size={30} />
      </a>

      {/* Tooltip */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition text-sm px-3 py-1 rounded-md whitespace-nowrap"
      style={{
        backgroundColor: "var(--black3)",
        color: "var(--color-white)"
      }}>
        Chat on WhatsApp
      </div>
      
    </div>
  );
};

export default WhatsappButton;
// src/app/not-found.jsx (Minimal Next.js 404, Styled)
import React from 'react';
import Link from 'next/link'; // Next.js specialized link component optimized

export default function NotFound() {
  return (
    <div className="bg-body-bg mt-[100px] min-h-screen text-body-color font-secondary flex flex-col items-center justify-center px-6 py-12 text-center">
      {/* 404 CONTENT Section (Minimal Spacing) */}
      <div className="text-center mb-10">
        <h1 className="text-8xl font-semibold text-primary mb-2 font-primary tracking-tight">404</h1>
        <p className="text-2xl font-medium text-white mb-4 font-primary">Page not found.</p>
        <p className="text-body-color max-w-lg mx-auto mb-8 text-sm">The page you requested seamlessly is not available.</p>
      </div>

      {/* CALL TO ACTION Button (Link back home) */}
      <Link href="/" className="bg-primary text-black px-10 py-2.5 rounded-md font-semibold hover:bg-opacity-90 transition-opacity flex items-center gap-2 text-sm">
        &larr; Go Back Home
      </Link>

      {/* Optional: Minimal Contact Info optimized */}
      <p className="text-xs text-body-color mt-20 opacity-70">Need assistance? amjadmalikf53@gmail.com</p>
    </div>
  );
}
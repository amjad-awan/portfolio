import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-toastify/dist/ReactToastify.css";
import Layout from "../components/common/Layout/Layout";
import { ToastContainer } from "react-toastify";
import AuthProvider from "@/context/authContext";
import FloatingChatButton from "@/components/WhatsappButton/WhatsappButton";
import AnimatedBackground from "@/components/common/AnimatedBackground/AnimatedBackground";
import HeroConstellation from "@/components/common/Heroconstellation/Heroconstellation";
// ... (all other imports remain same) ...

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Full-stack developer",
  description: "Portfolio of a full-stack developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* --- FALLBACK FIX STARTS HERE --- */}
      <head>
        {/* Manually injecting favicon link to force browser refresh */}
        <link rel="icon" href="/Images/logo2.svg" type="image/svg+xml" />
      </head>
      {/* --- FALLBACK FIX ENDS HERE --- */}
      <body className={inter.className}>
        <AnimatedBackground />
        <HeroConstellation />

        <AuthProvider>
          <Layout>{children}</Layout>
        </AuthProvider>
        <FloatingChatButton />
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}

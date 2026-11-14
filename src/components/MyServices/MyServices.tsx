
"use client";

import React from "react";
import SectionsHead from "../SectionsHead/SectionsHead";
import ServiceCard from "./ServiceCard";
import { motion, MotionConfig } from "framer-motion";


const services = [
  {
    number: "01",
    category: "FRONTEND DEVELOPMENT",
    title: "Modern Web Experiences",
    description:
      "Responsive, high-performance websites and web applications designed to deliver seamless experiences across every device.",
    technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="3.5" width="19" height="17" rx="2.5" />
        <path d="M2.5 9h19M7 6.25h.01M10 6.25h.01M7 13h10M7 16.5h6" />
      </svg>
    ),
  },
  {
    number: "02",
    category: "FULL-STACK DEVELOPMENT",
    title: "Complete Web Applications",
    description:
      "End-to-end applications with thoughtfully designed interfaces, reliable APIs, database architecture, and scalable functionality.",
    technologies: ["MERN Stack", "Next.js", "Node.js", "MongoDB"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 8h8M8 12h8M8 16h4M12 3v18" />
      </svg>
    ),
  },
  {
    number: "03",
    category: "SAAS DEVELOPMENT",
    title: "SaaS & Admin Dashboards",
    description:
      "Powerful dashboards with role-based access, data management, analytics, and workflows that simplify complex business operations.",
    technologies: ["RBAC", "REST APIs", "React", "Database Design"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 16v-4m5 4V8m5 8v-6M6 19h12" />
      </svg>
    ),
  },
  {
    number: "04",
    category: "BACKEND DEVELOPMENT",
    title: "Backend & API Engineering",
    description:
      "Secure backend systems and well-structured APIs with authentication, integrations, and efficient data handling.",
    technologies: ["Node.js", "Express", "NestJS", "MongoDB"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="5" rx="8.5" ry="3" />
        <path d="M3.5 5v7c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3V5M3.5 12v7c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3v-7" />
      </svg>
    ),
  },
  {
    number: "05",
    category: "AI & AUTOMATION",
    title: "AI-Powered Integrations",
    description:
      "Bring intelligent capabilities into your applications with LLM integrations, automated workflows, and AI-powered features.",
    technologies: ["OpenAI", "Gemini", "LLM APIs", "Automation"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5l2.2 6.1 6.3 2.4-6.3 2.3-2.2 6.2-2.3-6.2-6.2-2.3 6.2-2.4L12 2.5Z" />
        <path d="m19 15 1.2 2.8L23 19l-2.8 1.2L19 23l-1.2-2.8L15 19l2.8-1.2L19 15Z" />
      </svg>
    ),
  },
  {
    number: "06",
    category: "THIRD-PARTY INTEGRATIONS",
    title: "API & Payment Integrations",
    description:
      "Connect your product with external services, payment providers, CRMs, and business tools through reliable integrations.",
    technologies: ["REST APIs", "Stripe", "PayPal", "Webhooks"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M9 15l6-6M7.5 10.5l-2 2a4 4 0 0 0 5.7 5.7l2-2M16.5 13.5l2-2a4 4 0 0 0-5.7-5.7l-2 2" />
        <circle cx="12" cy="12" r="9.5" />
      </svg>
    ),
  },
];








// Parent animation: controls the sequence of service cards.
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.12,
    },
  },
};

// Heading animation.
const headingVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

// CTA animation.
const ctaVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const MyServices = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative overflow-hidden bg-[var(--body-bg)] py-[100px] md:py-[140px]"
      >
        <div className="mx-auto max-w-[1240px] px-5">

          {/* Section heading */}
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="mx-auto mb-16 max-w-[760px] text-center md:mb-20"
          >
            <SectionsHead
              lablePosition="center"
              lableText="MY SERVICES"
              hPosition="center"
              h={"Engineering digital products,\nbuilt to perform and scale."}
            />

            <p className="mx-auto mt-5 max-w-[590px] font-[var(--secondary-font)] text-[15px] leading-[1.9] text-[var(--body-color)] md:text-[16px]">
              I help businesses transform ideas into reliable digital products
              through modern frontend, backend and AI-powered technologies.
            </p>
          </motion.div>

          {/* Animated services grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {services.map((service) => (
              <ServiceCard key={service.number} {...service} />
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            variants={ctaVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="mt-12 flex flex-col items-center justify-center gap-3 border-t border-[var(--border-color)] pt-8 text-center sm:flex-row"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />

            <p className="text-[13px] tracking-wide text-[var(--body-color)]">
              Have a project in mind? Let's build something meaningful.
            </p>

            <a
              href="#contact"
              className="text-[13px] font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-white)]"
            >
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default MyServices;


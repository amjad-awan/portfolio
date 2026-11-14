"use client";

import React, { useEffect, useState } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import {
  RiArrowRightUpLine,
  RiCalendarCheckLine,
  RiCheckLine,
  RiFileCopyLine,
  RiGithubLine,
  RiLinkedinBoxLine,
  RiMailLine,
} from "react-icons/ri";
import Form from "./Form";

/* -------------------------------------------------------------------------- */
/* Content. Edit this block. Only promise what you will actually keep.         */
/* -------------------------------------------------------------------------- */

const CONTACT = {
  email: "hello@yourdomain.com", // TODO: replace with your real email
  bookingUrl: "", // Calendly / Cal.com link. Leave empty to hide the "Book a call" button
  linkedin: "", // full URL, or leave empty to hide
  github: "", // full URL, or leave empty to hide
};

const AVAILABLE = true; // shows the "accepting new projects" badge
const RESPONSE_TIME = "one business day";

const steps = [
  {
    title: "You send the details",
    text: "A few lines on what you need, your timeline and a rough budget.",
  },
  {
    title: "We talk it through",
    text: "A short call to clarify scope, risks and priorities. No obligation.",
  },
  {
    title: "You get a clear proposal",
    text: "Scope, timeline and cost in writing before any work starts.",
  },
];

const assurances = [
  "Direct line to the developer, with no account managers",
  "NDA available on request",
  "Clear scope and pricing before work starts",
];

/* ------------------------------ Motion ------------------------------ */

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, amount: 0.2 } as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

/* ---------------------------- Small pieces ---------------------------- */

const CopyEmail = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      /* clipboard unavailable: the mailto link still works */
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="flex shrink-0 items-center gap-[6px] border border-[#5b6676] px-[12px] py-[6px] text-[13px] text-[#b6bec9] transition-colors hover:border-[var(--color-primary)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
      >
        {copied ? (
          <>
            <RiCheckLine aria-hidden="true" className="text-[var(--color-primary)]" /> Copied
          </>
        ) : (
          <>
            <RiFileCopyLine aria-hidden="true" /> Copy
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
};

/* ------------------------------ Component ----------------------------- */

const GetInTouch = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto mb-[100px] max-w-[1200px] scroll-mt-[60px] px-[20px] lg:px-0"
      >
        <div className="grid grid-cols-1 gap-x-[64px] gap-y-[56px] lg:grid-cols-12">
          {/* ----------------------------- Pitch ----------------------------- */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="flex flex-col lg:col-span-5"
          >
            <motion.div variants={rise} className="flex items-center gap-[14px]">
              <span aria-hidden="true" className="h-[1px] w-[40px] bg-[var(--color-primary)]" />
              <p className="m-0 text-[13px] font-[500] uppercase tracking-[0.18em] text-[#b6bec9]">
                Start a project
              </p>
            </motion.div>

            <motion.h2
              id="contact-heading"
              variants={rise}
              className="m-0 mt-[20px] text-[36px] font-[600] leading-[1.1] text-white md:text-[48px]"
            >
              Tell me what you need built. I’ll tell you how I’d build it.
            </motion.h2>

            <motion.p
              variants={rise}
              className="m-0 mt-[24px] text-[17px] leading-[30px] text-[#b6bec9]"
            >
              Share a few details about your product, your timeline and your budget. You’ll get a
              considered reply from me within {RESPONSE_TIME}: honest questions, a suggested
              approach and clear next steps.
            </motion.p>

            {AVAILABLE && (
              <motion.div
                variants={rise}
                className="mt-[28px] inline-flex w-fit items-center gap-[10px] border border-[#3a4350] px-[14px] py-[8px]"
              >
                <span className="relative flex h-[8px] w-[8px]">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-primary)] opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-[8px] w-[8px] rounded-full bg-[var(--color-primary)]" />
                </span>
                <span className="text-[14px] text-white">Currently accepting new projects</span>
              </motion.div>
            )}

            {/* What happens next */}
            <motion.div variants={rise} className="mt-[44px]">
              <h3 className="m-0 text-[13px] font-[500] uppercase tracking-[0.18em] text-[#b6bec9]">
                What happens next
              </h3>

              <ol className="relative m-0 mt-[20px] list-none p-0">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={viewport}
                  transition={{ duration: 1.2, ease, delay: 0.3 }}
                  className="absolute bottom-[20px] left-[15px] top-[20px] w-[1px] origin-top bg-[#3a4350]"
                />
                {steps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-[18px] pb-[26px] last:pb-0">
                    <span className="relative z-[1] flex h-[31px] w-[31px] shrink-0 items-center justify-center border border-[#3a4350] bg-[var(--bg-color)] text-[13px] font-[500] text-[var(--color-primary)]">
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="m-0 text-[17px] font-[500] leading-[1.3] text-white">
                        {step.title}
                      </h4>
                      <p className="m-0 mt-[4px] text-[15px] leading-[24px] text-[#b6bec9]">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </motion.div>

            {/* Assurances */}
            <motion.ul variants={rise} className="m-0 mt-[36px] flex list-none flex-col gap-[12px] p-0">
              {assurances.map((item) => (
                <li key={item} className="flex items-start gap-[10px] text-[15px] text-white">
                  <RiCheckLine
                    aria-hidden="true"
                    className="mt-[3px] shrink-0 text-[18px] text-[var(--color-primary)]"
                  />
                  {item}
                </li>
              ))}
            </motion.ul>

            {/* Direct contact */}
            <motion.div variants={rise} className="mt-[40px] flex flex-col gap-[14px]">
              <div className="flex items-center justify-between gap-[12px] border border-[#3a4350] p-[14px]">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex min-w-0 items-center gap-[12px] text-[16px] text-white transition-colors hover:text-[var(--color-primary)]"
                >
                  <RiMailLine aria-hidden="true" className="shrink-0 text-[20px] text-[var(--color-primary)]" />
                  <span className="truncate">{CONTACT.email}</span>
                </a>
                <CopyEmail email={CONTACT.email} />
              </div>

              <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[12px]">
                {CONTACT.bookingUrl && (
                  <motion.a
                    href={CONTACT.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className="inline-flex items-center gap-[8px] border border-[var(--color-primary)] px-[18px] py-[10px] text-[15px] font-[500] text-white transition-colors hover:bg-[var(--color-primary)] hover:text-[var(--color-black)]"
                  >
                    <RiCalendarCheckLine aria-hidden="true" />
                    Book a call
                    <RiArrowRightUpLine aria-hidden="true" />
                  </motion.a>
                )}

                {CONTACT.linkedin && (
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-[6px] text-[15px] text-[#b6bec9] transition-colors hover:text-white"
                  >
                    <RiLinkedinBoxLine aria-hidden="true" className="text-[20px]" />
                    LinkedIn
                  </a>
                )}

                {CONTACT.github && (
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-[6px] text-[15px] text-[#b6bec9] transition-colors hover:text-white"
                  >
                    <RiGithubLine aria-hidden="true" className="text-[20px]" />
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* ------------------------------ Form ----------------------------- */}
          <motion.div
            variants={cardIn}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="lg:col-span-7"
          >
            <Form responseTime={RESPONSE_TIME} fallbackEmail={CONTACT.email} />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default GetInTouch;
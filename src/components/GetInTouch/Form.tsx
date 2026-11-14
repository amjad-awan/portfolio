"use client";

import React, { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  RiArrowRightLine,
  RiErrorWarningLine,
  RiShieldCheckLine,
} from "react-icons/ri";
import { sendMail } from "@/services/mailSender";

/* -------------------------------------------------------------------------- */
/* Options. Edit these to match how you actually quote work.                    */
/* -------------------------------------------------------------------------- */

const PROJECT_TYPES = ["Web app", "Mobile app", "SaaS / MVP", "API / backend", "Not sure yet"];

// Adjust the currency and ranges to your market.
const BUDGETS = ["Under $2k", "$2k – $5k", "$5k – $15k", "$15k+", "Not sure yet"];

/* -------------------------------------------------------------------------- */

export interface ContactValues {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
  website: string;
}

type Errors = Partial<Record<keyof ContactValues, string>>;
type Status = "idle" | "sending" | "success" | "error";

const initialValues: ContactValues = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  message: "",
  website: "",
};

// Sends the inquiry through your existing `send-mail` endpoint.
const defaultSubmit = async (values: ContactValues) => {
  const { name, email, phone, projectType, budget, message } = values;

  const res = await sendMail({
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    projectType,
    budget,
   
    message: [
      message.trim(),
      "",
      "-----",
      `Project type: ${projectType}`,
      `Budget: ${budget || "Not specified"}`,
    ].join("\n"),
  });

 
  const httpStatus = typeof res?.status === "number" ? res.status : undefined;
  if (!res || res.success === false || (httpStatus !== undefined && httpStatus >= 400)) {
    throw new Error("send-mail request failed");
  }
};

const validate = (v: ContactValues): Errors => {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!v.projectType) errors.projectType = "Please choose a project type.";
  if (v.message.trim().length < 20)
    errors.message = "Please add a little more detail (at least 20 characters).";
  return errors;
};

/* ----------------------------- Field building blocks ---------------------------- */

const inputBase =
  "w-full border bg-transparent px-[16px] py-[13px] text-[16px] text-white placeholder:text-[#8d97a6] outline-none transition-colors duration-200 focus:border-[var(--color-primary)]";

const borderFor = (error?: string) =>
  error ? "border-[#f87171]" : "border-[#5b6676]";

const FieldShell = ({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) => (
  <div>
    <label
      htmlFor={id}
      className="mb-[8px] flex items-baseline justify-between text-[14px] font-[500] text-white"
    >
      {label}
      {optional && (
        <span className="text-[13px] font-[400] text-[#b6bec9]">Optional</span>
      )}
    </label>
    {children}
    {error && (
      <p
        id={`${id}-error`}
        role="alert"
        className="m-0 mt-[6px] flex items-center gap-[6px] text-[13px] text-[#fca5a5]"
      >
        <RiErrorWarningLine aria-hidden="true" />
        {error}
      </p>
    )}
  </div>
);

// Native radio buttons, so keyboard and screen readers work for free.
// The highlight slides between options using a shared layoutId.
const ChipGroup = ({
  name,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) => (
  <fieldset className="m-0 min-w-0 border-0 p-0">
    <legend className="mb-[8px] p-0 text-[14px] font-[500] text-white">{legend}</legend>
    <div className="flex flex-wrap gap-[8px]">
      {options.map((option) => {
        const checked = value === option;
        return (
          <label key={option} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option}
              checked={checked}
              onChange={() => onChange(option)}
              className="peer sr-only"
            />
            <span
              className={`relative block overflow-hidden border px-[14px] py-[8px] text-[14px] transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--color-primary)] ${
                checked
                  ? "border-[var(--color-primary)] text-[var(--color-black)]"
                  : `${borderFor(error)} text-[#b6bec9] hover:border-[#c3cad4] hover:text-white`
              }`}
            >
              {checked && (
                <motion.span
                  layoutId={`${name}-active`}
                  transition={{ type: "spring", stiffness: 500, damping: 36 }}
                  className="absolute inset-0 bg-[var(--color-primary)]"
                />
              )}
              <span className="relative">{option}</span>
            </span>
          </label>
        );
      })}
    </div>
    {error && (
      <p role="alert" className="m-0 mt-[6px] flex items-center gap-[6px] text-[13px] text-[#fca5a5]">
        <RiErrorWarningLine aria-hidden="true" />
        {error}
      </p>
    )}
  </fieldset>
);

/* --------------------------------- Success view --------------------------------- */

const Success = ({
  name,
  email,
  responseTime,
  onReset,
}: {
  name: string;
  email: string;
  responseTime: string;
  onReset: () => void;
}) => (
  <motion.div
    key="success"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.5 }}
    className="flex flex-col items-start gap-[20px] py-[10px]"
    role="status"
  >
    <span className="flex h-[56px] w-[56px] items-center justify-center rounded-full border border-[var(--color-primary)] text-[var(--color-primary)]">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <motion.path
          d="M5 12.5l4.5 4.5L19 7.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
      </svg>
    </span>

    <h3 className="m-0 text-[28px] font-[500] leading-[1.2] text-white">
      Thanks{name ? `, ${name.split(" ")[0]}` : ""}. Your request is in.
    </h3>

    <p className="m-0 text-[16px] leading-[28px] text-[#b6bec9]">
      I’ll review the details and reply to{" "}
      <span className="text-white">{email}</span> within {responseTime}, usually with a few
      clarifying questions and a suggested next step.
    </p>

    <button
      type="button"
      onClick={onReset}
      className="mt-[4px] text-[15px] font-[500] text-white underline decoration-[var(--color-primary)] underline-offset-[6px] transition-colors hover:text-[var(--color-primary)]"
    >
      Send another request
    </button>
  </motion.div>
);

/* ------------------------------------- Form ------------------------------------- */

interface FormProps {
  responseTime?: string;
  fallbackEmail?: string; // shown if sending fails
  onSubmit?: (values: ContactValues) => Promise<void>;
}

const Form: React.FC<FormProps> = ({
  responseTime = "one business day",
  fallbackEmail,
  onSubmit = defaultSubmit,
}) => {
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const setField = (name: keyof ContactValues, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear a field's error as soon as the person starts fixing it
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setField(e.target.name as keyof ContactValues, e.target.value);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;

    // Honeypot filled = a bot. Pretend it worked, send nothing.
    if (values.website) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      await onSubmit(values);
      setStatus("success");
    } catch (error) {
      console.error("Contact form failed:", error);
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setStatus("idle");
  };

  const sending = status === "sending";

  return (
    <div className="border border-[#2a323d] bg-[var(--bg-color)] p-[28px] sm:p-[40px]">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <Success
            key="success"
            name={values.name}
            email={values.email}
            responseTime={responseTime}
            onReset={reset}
          />
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-[24px]"
          >
            <div>
              <h3 className="m-0 text-[26px] font-[500] leading-[1.2] text-white">
                Request a project quote
              </h3>
              <p className="m-0 mt-[8px] text-[15px] leading-[24px] text-[#b6bec9]">
                Takes about two minutes. The more detail you share, the more useful my reply.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2">
              <FieldShell id="name" label="Name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`${inputBase} ${borderFor(errors.name)}`}
                />
              </FieldShell>

              <FieldShell id="email" label="Work email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`${inputBase} ${borderFor(errors.email)}`}
                />
              </FieldShell>
            </div>

            <FieldShell id="phone" label="Phone or WhatsApp" optional>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 555 000 0000"
                value={values.phone}
                onChange={handleChange}
                className={`${inputBase} ${borderFor()}`}
              />
            </FieldShell>

            <ChipGroup
              name="projectType"
              legend="What do you need built?"
              options={PROJECT_TYPES}
              value={values.projectType}
              onChange={(v) => setField("projectType", v)}
              error={errors.projectType}
            />

            <ChipGroup
              name="budget"
              legend="Budget range"
              options={BUDGETS}
              value={values.budget}
              onChange={(v) => setField("budget", v)}
            />

            <FieldShell id="message" label="Tell me about your project" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="What are you building, who is it for, and when do you need it?"
                value={values.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`${inputBase} resize-y ${borderFor(errors.message)}`}
              />
            </FieldShell>

            {/* Honeypot: hidden from people and screen readers, tempting to bots */}
            <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={handleChange}
              />
            </div>

            {status === "error" && (
              <p
                role="alert"
                className="m-0 flex items-start gap-[8px] border border-[#7f3a3a] bg-[#1c0f10] p-[14px] text-[14px] leading-[22px] text-[#fecaca]"
              >
                <RiErrorWarningLine aria-hidden="true" className="mt-[3px] shrink-0" />
                <span>
                  Something went wrong sending your request. Please try again
                  {fallbackEmail ? (
                    <>
                      , or email me directly at{" "}
                      <a href={`mailto:${fallbackEmail}`} className="underline">
                        {fallbackEmail}
                      </a>
                    </>
                  ) : null}
                  .
                </span>
              </p>
            )}

            <div className="flex flex-col gap-[14px]">
              <motion.button
                type="submit"
                disabled={sending}
                whileHover={sending ? undefined : { y: -2 }}
                whileTap={sending ? undefined : { scale: 0.98 }}
                className="flex w-full items-center justify-center gap-[10px] bg-[var(--color-primary)] px-[28px] py-[16px] text-[16px] font-[600] text-[var(--color-black)] transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffffff] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? (
                  "Sending…"
                ) : (
                  <>
                    Request my quote
                    <RiArrowRightLine aria-hidden="true" className="text-[20px]" />
                  </>
                )}
              </motion.button>

              <p className="m-0 flex items-center gap-[8px] text-[13px] leading-[20px] text-[#b6bec9]">
                <RiShieldCheckLine aria-hidden="true" className="shrink-0 text-[16px] text-[var(--color-primary)]" />
                Your details are used only to reply to this inquiry.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Form;
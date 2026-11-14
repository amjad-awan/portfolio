
"use client";

import { useAuth } from "@/context/authContext";
import { sendMail } from "@/services/mailSender";
import React, { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "react-toastify";

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
  website: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  message: "",
  website: "",
};

const FormWrapper = () => {
  const { user } = useAuth();

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      email: user?.email || "",
    }));
  }, [user?.email]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!user) {
      toast.error("You must be logged in first");
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        projectType: formData.projectType,
        budget: formData.budget,
        message: formData.message.trim(),
        website: formData.website.trim(),
      };

      const res = await sendMail(payload);

      if (res?.success) {
        toast.success("Your project inquiry has been submitted successfully!");

        setFormData({
          ...initialFormData,
          email: user?.email || "",
        });
      } else {
        toast.error(res?.message || "Failed to submit your inquiry");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mb-[22px] w-full px-[20px] py-[18px] text-[var(--color-white)] outline-none bg-transparent border border-[var(--color-primary)] focus:border-white transition-colors";

  return (
    <form
      className="flex h-full flex-col"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="Your Name *"
        name="name"
        value={formData.name}
        onChange={handleChange}
        className={inputClass}
        required
      />

      <input
        type="email"
        placeholder="Your Email *"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className={inputClass}
        required
      />

      <input
        type="tel"
        placeholder="Your Mobile Number"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        className={inputClass}
      />

      <select
        name="projectType"
        value={formData.projectType}
        onChange={handleChange}
        className={`${inputClass} ${
          !formData.projectType ? "text-[var(--body-color)]" : ""
        }`}
      >
        <option value="" className="bg-[#09101a]">
          Select Project Type
        </option>
        <option value="Website Development" className="bg-[#09101a]">
          Website Development
        </option>
        <option value="Web Application" className="bg-[#09101a]">
          Web Application
        </option>
        <option value="MERN Stack Development" className="bg-[#09101a]">
          MERN Stack Development
        </option>
        <option value="Next.js Development" className="bg-[#09101a]">
          Next.js Development
        </option>
        <option value="AI Integration" className="bg-[#09101a]">
          AI Integration
        </option>
        <option value="Other" className="bg-[#09101a]">
          Other
        </option>
      </select>

      <select
        name="budget"
        value={formData.budget}
        onChange={handleChange}
        className={`${inputClass} ${
          !formData.budget ? "text-[var(--body-color)]" : ""
        }`}
      >
        <option value="" className="bg-[#09101a]">
          Select Your Budget
        </option>
        <option value="Below $500" className="bg-[#09101a]">
          Below $500
        </option>
        <option value="$500 - $1,000" className="bg-[#09101a]">
          $500 - $1,000
        </option>
        <option value="$1,000 - $3,000" className="bg-[#09101a]">
          $1,000 - $3,000
        </option>
        <option value="$3,000 - $5,000" className="bg-[#09101a]">
          $3,000 - $5,000
        </option>
        <option value="$5,000+" className="bg-[#09101a]">
          $5,000+
        </option>
        <option value="Not sure yet" className="bg-[#09101a]">
          Not sure yet
        </option>
      </select>

      <input
        type="url"
        placeholder="Existing Website URL (Optional)"
        name="website"
        value={formData.website}
        onChange={handleChange}
        className={inputClass}
      />

      <textarea
        placeholder="Tell me about your project *"
        name="message"
        value={formData.message}
        onChange={handleChange}
        className={`${inputClass} h-[142px] resize-y`}
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="Button inline-flex max-w-fit items-center justify-center bg-[var(--color-primary)] px-[40px] py-[20px] font-[600] text-[var(--color-black)] lowercase transition-all duration-300 hover:bg-[var(--black3)] hover:text-[var(--color-white)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : "Submit Now"}
      </button>
    </form>
  );
};

export default FormWrapper;

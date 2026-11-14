
"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";

interface ServiceType {
  number: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  icon: ReactNode;
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

const ServiceCard = ({
  number,
  category,
  title,
  description,
  technologies,
  icon,
}: ServiceType) => {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{
        y: -6,
        transition: {
          duration: 0.25,
          ease: "easeOut",
        },
      }}
      className="group relative flex min-h-[365px] flex-col overflow-hidden border border-[var(--border-color)] bg-[var(--bg-color)] p-7 transition-colors duration-300 hover:border-[var(--color-primary)]/40 md:p-8"
    >
      {/* Icon and number */}
      <div className="flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.25 }}
          className="flex h-[58px] w-[58px] items-center justify-center border border-[var(--border-color)] bg-[var(--black3)] text-[var(--color-primary)] transition-colors duration-300 group-hover:border-[var(--color-primary)]/40 group-hover:bg-[var(--color-primary)]/10"
        >
          <span className="h-7 w-7 [&>svg]:h-full [&>svg]:w-full [&>svg]:stroke-current [&>svg]:stroke-[1.5]">
            {icon}
          </span>
        </motion.div>

        <span className="font-mono text-[13px] tracking-wider text-[var(--gray4-color)] transition-colors group-hover:text-[var(--color-primary)]">
          / {number}
        </span>
      </div>

      {/* Content */}
      <div className="mt-9 flex-1">
        <p className="mb-3 text-[10px] font-semibold tracking-[2px] text-[var(--color-primary)]">
          {category}
        </p>

        <h3 className="text-[21px] font-semibold leading-[1.4] tracking-[-0.4px] text-[var(--color-white)] transition-colors duration-300 group-hover:text-[var(--color-primary)] md:text-[23px]">
          {title}
        </h3>

        <p className="mt-4 text-[14px] leading-[1.9] text-[var(--body-color)]">
          {description}
        </p>
      </div>

      {/* Technologies */}
      <div className="mt-8 border-t border-[var(--border-color)] pt-5">
        <div className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="border border-[var(--border-color)] bg-[var(--black3)] px-2.5 py-1.5 text-[10px] font-medium tracking-wide text-[var(--body-color)] transition-colors duration-300 group-hover:border-[var(--gray4-color)] group-hover:text-[var(--color-white)]"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-primary)] transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
};

export default ServiceCard;

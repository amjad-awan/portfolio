
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { RiArrowRightUpLine, RiCheckLine } from "react-icons/ri";
import { convertToPic } from "@/helpers/picture";

export interface Project {
  _id: string;
  photoId: string;
  title: string;
  type: string;
  description?: string;
  techStack?: string[];
  feature?: string[];
  link?: string;
}

const stripLeadingSymbols = (s: string) =>
  s.replace(/^[^\p{L}\p{N}]+/u, "").trim();

export const titleCase = (s = "") =>
  s.trim().replace(/\b\w/g, (c) => c.toUpperCase());

export const toChips = (items?: string[]): string[] => {
  if (!Array.isArray(items)) return [];

  const out: string[] = [];

  for (const raw of items) {
    let s = stripLeadingSymbols(String(raw));

    if (!s || /^(deployment|hosted|hosting)/i.test(s)) continue;

    s = s.split(/\s+for\s+|:/i)[0];
    s = s.replace(/\s*\(.*?\)/g, "").trim();

    s.split(/\s*&\s*/).forEach((part) => {
      const v = part.trim();
      if (v && !out.includes(v)) out.push(v);
    });
  }

  return out;
};

export const toHighlights = (items?: string[]): string[] => {
  if (!Array.isArray(items)) return [];

  return items
    .map((raw) => {
      const s = stripLeadingSymbols(String(raw));
      const head = s.includes(":") ? s.split(":")[0] : s;
      return head.length > 32
        ? `${head.slice(0, 29).trim()}…`
        : head.trim();
    })
    .filter(Boolean);
};

const cleanText = (s = "") =>
  s
    .replace(/\p{Extended_Pictographic}\uFE0F?/gu, "")
    .replace(/\s+/g, " ")
    .trim();

interface CardProps extends Project {
  featured?: boolean;
}

const Card: React.FC<CardProps> = ({
  _id,
  photoId,
  title,
  type,
  description,
  techStack,
  feature,
  featured = false,
}) => {
  const maxChips = featured ? 6 : 4;
  const allChips = toChips(techStack);
  const chips = allChips.slice(0, maxChips);
  const extra = allChips.length - chips.length;
  const highlights = featured ? toHighlights(feature).slice(0, 4) : [];
  const summary = cleanText(description);

  const imageUrl = convertToPic(photoId);

  return (
    <Link
      href={`/project/${_id}`}
      className={`group flex h-full flex-col overflow-hidden border border-[var(--gray3-color)] bg-[var(--gray2-color)] transition-colors duration-300 hover:border-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] ${
        featured ? "lg:flex-row" : ""
      }`}
    >
      <div
        className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[var(--gray3-color)] ${
          featured ? "lg:aspect-auto lg:min-h-[400px] lg:w-[58%]" : ""
        }`}
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 58vw"
              : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          quality={75}
          priority={featured}
          loading={featured ? "eager" : "lazy"}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        <span
          aria-hidden="true"
          className="absolute right-[16px] top-[16px] flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[var(--color-primary)] text-[20px] text-[var(--color-black)] transition-transform duration-300 group-hover:rotate-12 motion-reduce:transition-none"
        >
          <RiArrowRightUpLine />
        </span>
      </div>

      <div
        className={`flex flex-1 flex-col gap-[14px] p-[24px] ${
          featured ? "lg:justify-center lg:p-[40px]" : ""
        }`}
      >
        <div className="flex items-center gap-[12px]">
          <span
            aria-hidden="true"
            className="h-[1px] w-[32px] bg-[var(--color-primary)]"
          />
          <p className="m-0 font-primary text-[14px] text-[var(--body-color)]">
            {titleCase(type)}
          </p>
        </div>

        <h3
          className={`m-0 font-[500] leading-[1.25] text-white ${
            featured ? "text-[28px] lg:text-[34px]" : "text-[22px]"
          }`}
        >
          {title}
        </h3>

        {summary && (
          <p
            className={`m-0 text-[15px] leading-[24px] text-[var(--body-color)] ${
              featured ? "line-clamp-3 lg:line-clamp-4" : "line-clamp-3"
            }`}
          >
            {summary}
          </p>
        )}

        {highlights.length > 0 && (
          <ul className="m-0 grid list-none grid-cols-1 gap-[8px] p-0 sm:grid-cols-2">
            {highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-[8px] text-[14px] text-white/90"
              >
                <RiCheckLine
                  aria-hidden="true"
                  className="shrink-0 text-[18px] text-[var(--color-primary)]"
                />
                {h}
              </li>
            ))}
          </ul>
        )}

        {chips.length > 0 && (
          <ul className="m-0 mt-[4px] flex list-none flex-wrap gap-[8px] p-0">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-[var(--gray3-color)] px-[12px] py-[3px] text-[13px] text-[var(--body-color)]"
              >
                {chip}
              </li>
            ))}
            {extra > 0 && (
              <li className="rounded-full border border-[var(--gray3-color)] px-[12px] py-[3px] text-[13px] text-[var(--body-color)]">
                +{extra}
              </li>
            )}
          </ul>
        )}

        <span className="mt-auto inline-flex items-center gap-[6px] pt-[8px] text-[15px] font-[500] text-white transition-colors group-hover:text-[var(--color-primary)]">
          View project
          <RiArrowRightUpLine aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
};

export default Card;


"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";

import SectionsHead from "../SectionsHead/SectionsHead";
import Loader from "../common/Loader/Loader";
import Card, { titleCase, type Project } from "./Card";
import { getProjects } from "@/services/projects";

const PAGE_SIZE = 7;
const ALL = "All";

type Status = "loading" | "ready" | "error";

/* -------------------------- Category Helpers -------------------------- */

const categoryOf = (type = ""): string => {
  const t = type.toLowerCase();

  if (t.includes("mobile") || t.includes("native")) return "Mobile Apps";

  if (
    t.includes("website") ||
    t.includes("landing") ||
    t.includes("portfolio")
  ) {
    return "Websites";
  }

  if (
    t.includes("app") ||
    t.includes("dashboard") ||
    t.includes("full stack")
  ) {
    return "Web Apps";
  }

  return titleCase(type) || "Other";
};

/* -------------------------- Motion Variants --------------------------- */

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease,
    },
  },
};

/* ---------------------------- Component ------------------------------- */

const Projects = () => {
  const [portfolio, setPortfolio] = useState<Project[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [filter, setFilter] = useState(ALL);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Fetch projects
  const load = useCallback(async () => {
    setStatus("loading");

    try {
      const res = await getProjects(20);

      setPortfolio(
        Array.isArray(res?.data) ? (res.data as Project[]) : []
      );

      setStatus("ready");
    } catch (error) {
      console.error("Failed to load projects:", error);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Generate categories and counts
  const categories = useMemo(() => {
    const counts = new Map<string, number>();

    portfolio.forEach((project) => {
      const category = categoryOf(project.type);

      counts.set(category, (counts.get(category) ?? 0) + 1);
    });

    return Array.from(counts, ([name, count]) => ({
      name,
      count,
    }));
  }, [portfolio]);

  // Filter projects
  const filtered = useMemo(() => {
    if (filter === ALL) return portfolio;

    return portfolio.filter(
      (project) => categoryOf(project.type) === filter
    );
  }, [portfolio, filter]);

  // Projects currently displayed
  const shown = filtered.slice(0, visible);

  const remaining = Math.max(0, filtered.length - shown.length);

  // Reset pagination when category changes
  const changeFilter = (next: string) => {
    setFilter(next);
    setVisible(PAGE_SIZE);
  };

  // Show more projects
  const showMore = () => {
    setVisible((current) =>
      Math.min(current + PAGE_SIZE - 1, filtered.length)
    );
  };

  const pillBase =
    "rounded-full border px-[18px] py-[8px] text-[15px] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]";

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-label="Projects"
        className="mx-auto mb-[100px] max-w-[1200px] scroll-mt-[60px] px-[20px] pt-[90px] lg:px-0"
      >
        {/* SECTION HEADING */}
        <div className="mx-auto mb-[50px] max-w-[800px]">
          <SectionsHead
            lablePosition="center"
            lableText="PROJECT SHOWCASE"
            hPosition="center"
            h="Recent projects I've built"
          />
        </div>

        {/* CATEGORY FILTERS */}
        {status === "ready" && categories.length > 1 && (
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-[40px] flex flex-wrap justify-center gap-[10px]"
          >
            {[{ name: ALL, count: portfolio.length }, ...categories].map(
              ({ name, count }) => {
                const active = name === filter;

                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => changeFilter(name)}
                    className={`${pillBase} ${
                      active
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-black)]"
                        : "border-[var(--gray3-color)] text-[var(--body-color)] hover:border-[var(--color-primary)] hover:text-white"
                    }`}
                  >
                    {name}

                    <span
                      className={`ml-[8px] text-[13px] ${
                        active ? "opacity-70" : "opacity-60"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              }
            )}
          </div>
        )}

        {/* LOADING */}
        {status === "loading" && (
          <div className="my-[80px]">
            <Loader />
          </div>
        )}

        {/* ERROR */}
        {status === "error" && (
          <div role="alert" className="my-[80px] text-center">
            <p className="m-0 text-[16px] text-[var(--body-color)]">
              Projects couldn&apos;t be loaded right now.
            </p>

            <button
              type="button"
              onClick={load}
              className="mt-[20px] border border-[var(--gray3-color)] px-[28px] py-[12px] text-[16px] text-white transition-colors hover:border-[var(--color-primary)]"
            >
              Try again
            </button>
          </div>
        )}

        {/* EMPTY STATE */}
        {status === "ready" && filtered.length === 0 && (
          <p className="my-[80px] text-center text-[16px] text-[var(--body-color)]">
            No projects to show yet. Check back soon.
          </p>
        )}

        {/* PROJECT GRID */}
        {status === "ready" && filtered.length > 0 && (
          <>
            <p className="sr-only" aria-live="polite">
              Showing {shown.length} of {filtered.length} projects
            </p>

            <motion.ul
              key={filter}
              className="m-0 grid list-none grid-cols-1 gap-[24px] p-0 md:grid-cols-2 lg:grid-cols-3"
            >
              {shown.map((project, index) => (
                <motion.li
                  key={project._id}
                  variants={rise}
                  initial="hidden"
                  animate="show"
                  className={`min-w-0 ${
                    index === 0 ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
                >
                  <Card {...project} featured={index === 0} />
                </motion.li>
              ))}
            </motion.ul>

            {/* SHOW MORE */}
            {remaining > 0 && (
              <div className="mt-[50px] flex justify-center">
                <motion.button
                  type="button"
                  onClick={showMore}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="border border-[var(--gray3-color)] px-[32px] py-[14px] text-[16px] font-[500] text-white transition-colors duration-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  Show more projects ({remaining})
                </motion.button>
              </div>
            )}
          </>
        )}
      </section>
    </MotionConfig>
  );
};

export default Projects;

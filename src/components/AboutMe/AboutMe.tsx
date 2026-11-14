"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { RiArrowRightUpLine, RiChat3Line, RiCodeSSlashLine, RiRocketLine } from "react-icons/ri";
import SectionsHead from "../SectionsHead/SectionsHead";
import CvButton from "../CvButton/CvButton";
import img from "../../../public/assets/images/about-me.png";

/* ------------------------------------------------------------------ */
/* Content. Edit this block: everything shown on the page lives here.  */
/* ------------------------------------------------------------------ */

const lead =
  "I’m a full-stack developer who turns rough ideas into products people actually enjoy using. I care as much about how something feels as how it’s built.";

const body =
  "I work directly with founders and small teams: no account managers, no hand-offs. You talk to the person writing the code, from the first call through launch and the updates after it.";

const principles = [
  {
    icon: RiRocketLine,
    title: "From idea to launch",
    text: "Design, front end, back end and deployment handled by one developer, so nothing gets lost between teams.",
  },
  {
    icon: RiChat3Line,
    title: "Straight communication",
    text: "Regular short updates and honest estimates, straight from the person doing the work.",
  },
  {
    icon: RiCodeSSlashLine,
    title: "Built to last",
    text: "Clean, readable code that stays easy to extend long after the project goes live.",
  },
];

const tools = ["React", "Next.js", "TypeScript", "Node.js", "React Native", "Tailwind CSS"];

/* ------------------------------ Motion ------------------------------ */

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, amount: 0.2 } as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const portraitIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease, staggerChildren: 0.15, delayChildren: 0.35 },
  },
};

const frameIn: Variants = {
  hidden: { opacity: 0, x: 0, y: 0 },
  show: { opacity: 1, x: 16, y: 16, transition: { duration: 0.9, ease } },
};

const badgeIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/* ----------------------------- Component ---------------------------- */

const AboutMe = () => {
  const portraitRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Gentle parallax: the photo drifts slightly inside its frame while scrolling.
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-label="About me"
        className="mx-auto mb-[100px] max-w-[1200px] scroll-mt-[100px] px-[20px] lg:px-0"
      >
        <div className="grid grid-cols-1 items-center gap-x-[70px] gap-y-[80px] md:grid-cols-12">
          {/* ------------------------- Portrait ------------------------- */}
          <div className="flex justify-center md:col-span-5 md:justify-start">
            <motion.div
              ref={portraitRef}
              variants={portraitIn}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="relative aspect-[4/5] w-[calc(100%-16px)] max-w-[364px]"
            >
              {/* Offset outline behind the photo */}
              <motion.div
                variants={frameIn}
                aria-hidden="true"
                className="absolute inset-0 border border-[var(--color-primary)]"
              />

              <div className="relative h-full w-full overflow-hidden bg-[var(--gray2-color)]">
                <motion.div
                  style={{ y: reduce ? 0 : parallaxY }}
                  className="absolute inset-[-8%]"
                >
                  <Image
                    src={img}
                    alt="Portrait of the developer"
                    fill
                    sizes="(min-width: 768px) 364px, 90vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>

              {/* Availability card overlapping the photo */}
              <motion.div
                variants={badgeIn}
                role="status"
                className="absolute bottom-[-24px] left-[-8px] flex items-center gap-[12px] bg-[var(--gray2-color)] px-[20px] py-[14px] shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:left-[-24px]"
              >
                <span className="relative flex h-[10px] w-[10px]">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-primary)] opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-[10px] w-[10px] rounded-full bg-[var(--color-primary)]" />
                </span>
                <span className="text-[15px] font-[500] leading-[1.2] text-[var(--color-white)]">
                  Open to new projects
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* -------------------------- Story --------------------------- */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="flex flex-col md:col-span-7"
          >
            <motion.div variants={rise}>
              <SectionsHead
                lablePosition="left"
                lableText="ABOUT ME"
                hPosition="left"
                h="Transforming visions into exceptional portfolios"
              />
            </motion.div>

            <motion.p
              variants={rise}
              className="m-0 mt-[40px] max-w-[62ch] text-[20px] font-[400] leading-[34px] text-[var(--color-white)]"
            >
              {lead}
            </motion.p>

            <motion.p
              variants={rise}
              className="m-0 mt-[16px] max-w-[62ch] text-[16px] font-[400] leading-[28px] text-[var(--body-color)]"
            >
              {body}
            </motion.p>

            <motion.ul
              variants={stagger}
              className="m-0 mt-[40px] list-none divide-y divide-[var(--gray3-color)] border-y border-[var(--gray3-color)] p-0"
            >
              {principles.map(({ icon: Icon, title, text }) => (
                <motion.li
                  key={title}
                  variants={rise}
                  className="flex items-start gap-[20px] py-[22px]"
                >
                  <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[var(--gray3-color)]">
                    <Icon
                      aria-hidden="true"
                      className="text-[22px] text-[var(--color-primary)]"
                    />
                  </span>
                  <div>
                    <h3 className="m-0 text-[18px] font-[500] leading-[1.3] text-[var(--color-white)]">
                      {title}
                    </h3>
                    <p className="m-0 mt-[4px] text-[15px] leading-[24px] text-[var(--body-color)]">
                      {text}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              variants={rise}
              className="mt-[40px] flex flex-wrap items-center gap-x-[30px] gap-y-[16px]"
            >
              <CvButton />
              <motion.a
                href="#contact"
                whileHover={{ x: 3 }}
                className="inline-flex items-center gap-[6px] text-[16px] font-[500] text-[var(--color-white)] underline decoration-[var(--color-primary)] underline-offset-[6px]"
              >
                Start a conversation
                <RiArrowRightUpLine aria-hidden="true" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* --------------------------- Tools ---------------------------- */}
        <motion.ul
          aria-label="Technologies I work with"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease }}
          className="m-0 mt-[90px] flex list-none flex-wrap justify-center gap-x-[40px] gap-y-[12px] border-y border-[var(--gray3-color)] px-0 py-[24px]"
        >
          {tools.map((tool) => (
            <li
              key={tool}
              className="text-[15px] font-[500] text-[var(--body-color)]"
            >
              {tool}
            </li>
          ))}
        </motion.ul>
      </section>
    </MotionConfig>
  );
};

export default AboutMe;
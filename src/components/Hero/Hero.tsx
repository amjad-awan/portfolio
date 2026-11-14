
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./style.module.scss";
import CvButton from "../CvButton/CvButton";
import img from "../../../public/assets/images/hero-banner.png";

const words = [
  "Web Apps.",
  "SaaS Products.",
  "AI Solutions.",
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.container}>

        {/* LEFT CONTENT */}
        <div className={styles.content}>

          <div className={styles.availability}>
            <span className={styles.statusDot}></span>
            Available for new opportunities
          </div>

          <p className={styles.intro}>
            HELLO, I'M <span>AMJAD MEHMOOD</span>
          </p>

        <h1 className={styles.heading}>
  I BUILD
  <br />
  <span className={styles.rotatingText} key={index}>
    {words[index]}
  </span>
</h1>

          <p className={styles.description}>
            Full-Stack JavaScript Developer specializing in React,
            Next.js and Node.js. I help businesses turn complex
            ideas into scalable, high-performance digital products
            with exceptional user experiences.
          </p>

          <div className={styles.actions}>
            <CvButton />

            <a href="#contact" className={styles.contactBtn}>
              Let's Talk
              <span>↗</span>
            </a>
          </div>

          {/* SOCIAL PROOF */}
          <div className={styles.stats}>

            <div className={styles.stat}>
              <h3>3.5<span>+</span></h3>
              <p>Years Experience</p>
            </div>

            <div className={styles.stat}>
              <h3>29<span>+</span></h3>
              <p>Projects Delivered</p>
            </div>

            <div className={styles.stat}>
              <h3>838<span>+</span></h3>
              <p>Upwork Hours</p>
            </div>

          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className={styles.visual}>

          <div className={styles.imageGlow}></div>

          <div className={styles.imageFrame}>
            <Image
              src={img}
              alt="Amjad Mehmood - Full Stack Developer"
              priority
              className={styles.profileImage}
            />
          </div>

          {/* FLOATING TECH CARD */}
          <div className={styles.floatingCard}>
            <div className={styles.cardIcon}>
              {"</>"}
            </div>

            <div>
              <strong>Full-Stack Developer</strong>
              <span>Building digital experiences</span>
            </div>
          </div>

          <div className={styles.circleDecoration}></div>

        </div>

      </div>

      {/* BOTTOM LABEL */}
      <div className={styles.bottomLabel}>
        <span>REACT.JS</span>
        <span>NEXT.JS</span>
        <span>NODE.JS</span>
        <span>TYPESCRIPT</span>
        <span>AI INTEGRATION</span>
      </div>

    </section>
  );
};

export default Hero;

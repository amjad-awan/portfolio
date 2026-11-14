"use client";

import React from "react";
import styles from "./style.module.scss";

const items = [
  "PHP",
  "Python",
  "UI/UX Design",
  "Web Development",
  "JavaScript",
  "React.js",
  "Next.js",
  "Node.js",
  "AI Solutions",
];

const Marquee = () => {
  return (
    <section className={styles.marqueeSection} aria-label="Technologies and services">
      <div className={styles.marquee}>
        <div className={styles.track}>
          {[0, 1].map((group) => (
            <div
              className={styles.group}
              key={group}
              aria-hidden={group === 1}
            >
              {items.map((item, index) => (
                <div className={styles.item} key={`${group}-${index}`}>
                  <span className={styles.itemText}>{item}</span>
                  <span className={styles.separator}>✳</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
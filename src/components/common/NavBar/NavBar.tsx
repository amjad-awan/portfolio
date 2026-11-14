
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HiOutlineBars3CenterLeft } from "react-icons/hi2";
import { RxCross2 } from "react-icons/rx";
import { FaCircleUser } from "react-icons/fa6";

import logo from "../../../../public/assets/images/logo2.svg";
import FormWrapper from "../FormWrapper/FormWrapper";
import styles from "./style.module.scss";
import { useAuth } from "@/context/authContext";

const NavBar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const { user, setShowModal } = useAuth();

  const isHome = pathname === "/";

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: isHome ? "/#about" : "/about" },
    { label: "Services", href: isHome ? "/#services" : "/services" },
    { label: "Projects", href: isHome ? "/#projects" : "/projects" },
    { label: "Blogs", href: isHome ? "/#blogs" : "/blogs" },
    { label: "Contact", href: isHome ? "/#contact" : "/contact" },
  ];

  const closeDrawer = () => setIsOpen(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.navbar}>
          {/* LOGO */}
          <Link
            href="/"
            className={styles.logo}
            aria-label="Amjad Mehmood - Home"
          >
            <Image
              src={logo}
              alt="Amjad Mehmood"
              priority
              width={160}
              height={65}
              className={styles.logoImage}
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
        
<nav className={styles.desktopNav} aria-label="Main navigation">
  {navItems.map((item) => {
    const isActive =
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href ||
          (item.href.startsWith("/#") && isHome);

    return (
      <Link
        key={item.label}
        href={item.href}
        className={`${styles.navLink} ${
          isActive ? styles.activeLink : ""
        }`}
        aria-current={isActive ? "page" : undefined}
      >
        <span className={styles.letterWave}>
          {item.label.split("").map((char, index) => (
            <span
              key={index}
              className={styles.letterWrapper}
              style={{ "--i": index } as React.CSSProperties}
            >
              <span className={styles.letterOriginal}>
                {char === " " ? "\u00A0" : char}
              </span>

              <span className={styles.letterHover}>
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </span>
      </Link>
    );
  })}
</nav>


          {/* RIGHT ACTIONS */}
          <div className={styles.navActions}>
            {/* AUTH BUTTON */}
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className={styles.authButton}
              aria-label={user ? "Open account" : "Login or register"}
              title={user ? "My Account" : "Login / Register"}
            >
              {user?.displayName ? (
                <span className={styles.userInitial}>
                  {user.displayName.charAt(0).toUpperCase()}
                </span>
              ) : (
                <FaCircleUser />
              )}
            </button>

            {/* MENU BUTTON */}
            <button
              type="button"
              className={`${styles.menuButton} ${
                isOpen ? styles.menuButtonActive : ""
              }`}
              onClick={() => setIsOpen((previous) => !previous)}
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
              aria-controls="navigation-drawer"
            >
              <span className={styles.menuButtonIcon}>
                {isOpen ? <RxCross2 /> : <HiOutlineBars3CenterLeft />}
              </span>

              <span className={styles.menuButtonText}>
                {isOpen ? "Close" : "Talk"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* DRAWER */}
      <div
        className={`${styles.drawerWrapper} ${
          isOpen ? styles.drawerVisible : ""
        }`}
        aria-hidden={!isOpen}
      >
        {/* OVERLAY */}
        <button
          type="button"
          className={styles.overlay}
          onClick={closeDrawer}
          tabIndex={isOpen ? 0 : -1}
          aria-label="Close navigation menu"
        />

        {/* DRAWER PANEL */}
        <aside
          id="navigation-drawer"
          className={`${styles.drawer} ${
            isOpen ? styles.drawerOpen : ""
          }`}
          aria-label="Navigation menu"
          inert={!isOpen}
        >
          {/* DRAWER HEADER */}
          <div className={styles.drawerHeader}>
            <div>
              <span className={styles.drawerEyebrow}>
                PORTFOLIO / {new Date().getFullYear()}
              </span>

              <p className={styles.drawerBrand}>
                AMJAD<span>.</span>
              </p>
            </div>

            <button
              type="button"
              onClick={closeDrawer}
              className={styles.closeButton}
              aria-label="Close menu"
            >
              <RxCross2 />
            </button>
          </div>

          {/* DRAWER CONTENT */}
          <div className={styles.drawerBody}>
            <div className={styles.drawerIntro}>
              <span className={styles.sectionLabel}>EXPLORE</span>
              <p>Ideas into digital experiences.</p>
            </div>

            {/* MOBILE NAVIGATION ONLY */}
            <nav
              className={styles.drawerNav}
              aria-label="Drawer navigation"
            >
              {navItems.map((item, index) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeDrawer}
                  className={styles.drawerLink}
                >
                  <span className={styles.linkNumber}>
                    0{index + 1}
                  </span>

                  <span>{item.label}</span>

                  <span className={styles.linkArrow}>↗</span>
                </Link>
              ))}
            </nav>

            {/* CONTACT CTA */}
            <div className={styles.drawerContact}>
              <span className={styles.sectionLabel}>
                HAVE A PROJECT?
              </span>

              <h3>
                Let's build something
                <span> meaningful.</span>
              </h3>

              <p>
                Have an idea or need a development partner? Let's discuss
                your next project.
              </p>

              {/* <Link
                href={isHome ? "/#contact" : "/contact"}
                className={styles.contactLink}
                onClick={closeDrawer}
              >
                Let's Talk <span>↗</span>
              </Link> */}
            </div>

            {/* DESKTOP CONTACT FORM */}
            <div className={styles.desktopForm}>
              <span className={styles.sectionLabel}>
                SEND A MESSAGE
              </span>

              <FormWrapper />
            </div>
          </div>

          {/* DRAWER FOOTER */}
          <div className={styles.drawerFooter}>
            <span>FULL-STACK DEVELOPER</span>
            <span>© {new Date().getFullYear()} AMJAD</span>
          </div>
        </aside>
      </div>
    </>
  );
};

export default NavBar;

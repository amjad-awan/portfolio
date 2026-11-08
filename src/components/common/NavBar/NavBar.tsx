"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { HiOutlineBars3CenterLeft } from "react-icons/hi2";

import logo from "../../../../public/assets/images/logo2.svg";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import FormWrapper from "../FormWrapper/FormWrapper";
import { usePathname } from "next/navigation";

const NavBar = () => {
  const pathName = usePathname();
  const [isOpen, setIsOpen] = useState(false); // false = closed

  const openDrawer = () => setIsOpen(true);
  const closeDrawer = () => setIsOpen(false);
  const toggleDrawer = () => setIsOpen((prev) => !prev);

  const isHome = pathName === "/";
  const navItems = [
    { label: "home", href: "/" },
    { label: "about", href: isHome ? "/#about" : "/about" },
    { label: "services", href: isHome ? "/#services" : "/services" },
    { label: "projects", href: isHome ? "/#projects" : "/projects" },
    { label: "contact", href: isHome ? "/#contact" : "/contact" },
    { label: "blogs", href: isHome ? "/#blogs" : "/blogs" },
  ];

  // close drawer when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathName]);

  // lock body scroll while open + close on Escape
  useEffect(() => {
    const onKey = (e:any) => e.key === "Escape" && setIsOpen(false);
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <>
      {/* ---------- TOP BAR ---------- */}
      <div className="navbar fixed z-[7] top-0 right-0 left-0 max-w-[1200px] w-[100%] mx-auto h-[80px] bg-[var(--black3)] flex justify-between items-center">
        <div className="logo w-[180px] h-[110px]">
          <Image
            src={logo}
            alt="logo"
            className="object-contain w-[100%] h-[100%]"
          />
        </div>

        <ul className="list-none hidden md:flex gap-[30px]">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="uppercase font-primary font-[600] text-[14px] text-[var(--color-white)] li-wave"
            >
              <Link href={item.href} className="px-[10px] flex">
                {item.label.split("").map((ch, i) => (
                  <div key={i}>{ch}</div>
                ))}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isOpen}
          onClick={toggleDrawer}
          className="bg-[var(--color-primary)] cursor-pointer text-[var(--bg-color)] w-[80px] flex font-primary text-[40px] justify-center items-center h-[80px]"
        >
          <HiOutlineBars3CenterLeft />
        </button>
      </div>

      {/* ---------- DRAWER ---------- */}
      <div
        aria-hidden={!isOpen}
        onClick={closeDrawer}
        className={`fixed inset-0 z-[99] overflow-hidden transition-[visibility] duration-500 ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        {/* overlay */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-500 ease-in-out ${
            isOpen ? "opacity-50" : "opacity-0"
          }`}
        />

        {/* panel */}
        <aside
          onClick={(e) => e.stopPropagation()}
          className={`absolute inset-y-0 right-0 w-[90%] md:w-[400px] bg-[var(--bg-color)] shadow-lg overflow-y-auto transition-transform duration-500 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="bg-[var(--black3)] px-[10px] flex justify-between items-center h-[80px]">
            <p className="uppercase font-primary text-[20px] font-[600] text-[var(--color-white)]">
              amjad
            </p>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeDrawer}
              className="cursor-pointer flex justify-center items-center bg-[var(--color-primary)] w-[30px] h-[30px] rounded-full"
            >
              <RxCross2 />
            </button>
          </div>

          {/* mobile links */}
          <ul className="list-none px-[30px] py-[20px] md:hidden flex flex-col">
            {navItems.map((item) => (
              <li
                key={item.label}
                className="uppercase border-b-[1px] py-[15px] border-[#f5f4f41a] font-primary font-[600] text-[14px] text-[var(--color-white)] li-wave"
              >
                <Link href={item.href} className="flex" onClick={closeDrawer}>
                  {item.label.split("").map((ch, i) => (
                    <div key={i}>{ch}</div>
                  ))}
                </Link>
              </li>
            ))}
          </ul>

          {/* desktop-only info + form */}
          <div className="p-5 hidden md:block pb-[100px] px-[30px]">
            <h2 className="text-xl font-bold mt-[40px] text-[var(--color-white)] mb-4">
              ABOUT US
            </h2>
            <p className="mb-4 font-primary text-[var(--body-color)] leading-[1.7] text-[16px] font-[400]">
              Ready to take your project to the next level? Let's collaborate
              and build something amazing together! Reach out and let's get
              started on turning your vision into reality.
            </p>
            <h4 className="text-lg font-primary text-[var(--color-white)] text-[20px] uppercase mt-[50px] mb-[20px]">
              GET IN TOUCH
            </h4>
            <FormWrapper />
          </div>
        </aside>
      </div>
    </>
  );
};

export default NavBar;
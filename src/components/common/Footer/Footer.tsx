import React from "react";
import Link from "next/link";
import { FaLinkedin, FaTwitterSquare } from "react-icons/fa";
import { FaSquareUpwork } from "react-icons/fa6";
import { TbBrandFiverr } from "react-icons/tb";
import { MdLocationOn, MdPhone, MdEmail } from "react-icons/md";

// ---- Edit your real details here ----
const CONTACT = {
  name: "Amjad Mehmood",
  address: "Lahore Pakistan", // TODO: replace
  phoneDisplay: "0302 7543636",
  phoneHref: "tel:+923027543636",
  email: "amjadmalikf53@gmail.com",
};

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/amjad-mehmood-2bb417221/",
    Icon: FaLinkedin,
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01fe666696114ee1da?viewMode=1",
    Icon: FaSquareUpwork,
  },
  {
    label: "Fiverr",
    href: "https://www.fiverr.com/amjadwebgraphic?public_mode=true",
    Icon: TbBrandFiverr,
  },
  // TODO: add your real Twitter/X URL, or delete this entry
  // { label: "Twitter", href: "https://twitter.com/yourhandle", Icon: FaTwitterSquare },
];

const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Sitemap", href: "/sitemap.xml" },
];
// -------------------------------------

const iconCircle =
  "bg-[var(--color-primary)] w-[100px] h-[100px] rounded-full flex justify-center items-center text-[#02050A] text-[40px]";
const titleClass =
  "text-[#fff] text-[20px] mt-[20px] mb-[5px] lg:mb-[10px] font-[500] font-primary";
const textClass =
  "text-[var(--body-color)] text-[16px] font-[400] font-primary leading-[30px] block";
const linkClass = `${textClass} transition-all duration-500 hover:text-[var(--color-primary)]`;

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="max-w-[1200px] px-[20px] md:px-0 gap-[30px] mx-auto mt-[120px] grid grid-cols-1 lg:grid-cols-3">
        {/* Address */}
        <div>
          <div className={iconCircle} aria-hidden="true">
            <MdLocationOn />
          </div>
          <h3 className={titleClass}>Address</h3>
          <address className={`${textClass} not-italic`}>{CONTACT.address}</address>
        </div>

        {/* Phone */}
        <div>
          <div className={iconCircle} aria-hidden="true">
            <MdPhone />
          </div>
          <h3 className={titleClass}>Let&apos;s talk</h3>
          <a href={CONTACT.phoneHref} className={linkClass}>
            {CONTACT.phoneDisplay}
          </a>
        </div>

        {/* Email + socials */}
        <div>
          <div className={iconCircle} aria-hidden="true">
            <MdEmail />
          </div>
          <h3 className={titleClass}>Send us an email</h3>
          <a href={`mailto:${CONTACT.email}`} className={linkClass}>
            {CONTACT.email}
          </a>

          <ul className="flex gap-[20px] mt-[30px]">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-[var(--color-primary)] text-[30px] leading-none block transition-all duration-500 hover:opacity-50"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-[20px] md:px-0 flex flex-col md:flex-row justify-between items-start md:items-center max-w-[1200px] py-[30px] gap-[20px] mt-[70px] mx-auto border-t border-[#fff1]">
        <p className="text-[16px] font-primary font-[400] leading-[1.7] opacity-50 text-[var(--body-color)]">
          © {CONTACT.name} {year} | All Rights Reserved
        </p>
        <ul className="flex gap-[20px]">
          {LEGAL_LINKS.map(({ label, href }) => (
            <li
              key={label}
              className="text-[var(--body-color)] opacity-50 transition-all duration-500 hover:opacity-100 hover:text-[var(--color-primary)]"
            >
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
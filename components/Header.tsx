"use client";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { useState } from "react";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);


  return (
    <>
      {/* Mobile Header */}
      <div className="flex m-2 md:hidden justify-between py-4 gap-8">
        {/* logo */}
        <a className="flex sm:flex-col lg:flex-row gap-4 lg:gap-4 items-center">
          <div className="brand__crest">
            <span>{site.letter}</span>
          </div>
          <div className="brand__text">
            <span className="brand__name">{site.shortName}</span>
            <span className="brand__sub">SCHOOL SYSTEM</span>
            <span className="brand__tag">Nurturing Minds. Building Futures.</span>
          </div>
        </a>

        <button onClick={() => setMenuOpen(!menuOpen)}>
          <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
        </button>
      </div>
      <header
        className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row lg:flex-row py-2 lg:py-4 gap-4 lg:gap-8 items-center justify-center`}
      >
        {/* Desktop Header */}
        <a className="hidden md:flex sm:flex-col lg:flex-row gap-4 lg:gap-4 items-center">
          <div className="brand__crest">
            <span>{site.letter}</span>
          </div>
          <div className="brand__text">
            <span className="brand__name">{site.shortName}</span>
            <span className="brand__sub">SCHOOL SYSTEM</span>
            <span className="brand__tag">Nurturing Minds. Building Futures.</span>
          </div>
        </a>
        <div className="flex flex-col gap-0">
          <div className="header__right">
            <div className="header__meta">
              <div className="portals-links flex sm:flex-col md:flex-row lg:flex-row gap-1">
                <a href="https://sms-prototype-seven.vercel.app/">Parent Portal</a>
                <div>|</div>
                <a href="https://sms-prototype-seven.vercel.app/">Teacher Portal</a>
                <div>|</div>
                <a href="https://sms-prototype-seven.vercel.app/">Admin Portal</a>
              </div>
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="meta-link">
                <Icon name="phone" className="icon icon--tiny" />
                <span>{site.contact.phone}</span>
              </a>
              <a href={`mailto:${site.contact.email}`} className="meta-link">
                <Icon name="mail" className="icon icon--tiny" />
                <span>{site.contact.email}</span>
              </a>
              <div className="header__socials" aria-label="Social links">
                <a href="#" className="bi bi-facebook text-lg" aria-label="Facebook" />
                <a href="#" className="bi bi-youtube text-lg" aria-label="Instagram" />
                <a href="#" className="bi bi-instagram text-lg" aria-label="Youtube" />
              </div>
            </div>
          </div>
          <nav className="container nav" aria-label="Primary">
            {site.nav.map((item) => {
              const href = `/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`;
              const isActive = pathname === href || (item.toLowerCase() === "home" && pathname === "/");
              return (
                <a key={item} href={href} className={`nav__link ${isActive ? "is-active" : ""}`}>
                  {item}
                </a>
              );
            })}
            <a href="#admissions" className="button button--primary button--small">
              <Icon name="arrow-right" className="icon icon--tiny" />
              Apply Now
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
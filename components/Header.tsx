"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { LANGS } from "./i18n";

export function Header() {
  const { t, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node))
        setDropOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropOpen(false);
        setSheetOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const services = [
    { href: "/dawah", label: t("nav.dawah") },
    { href: "/talim", label: t("nav.talim") },
    { href: "/ruqyah", label: t("nav.ruqyah") },
    { href: "/book", label: t("nav.pubs") },
  ];

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label="Nukhab Center Bangladesh">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="mark"
              src="/images/nukhab-logo.png"
              alt="Nukhab Center Bangladesh logo"
            />
            <span className="lockup">
              <span className="abbr">NCB</span>
              <span className="full">{t("brand.full")}</span>
            </span>
          </Link>

          <nav>
            <ul className="menu">
              <li>
                <Link href="/">{t("nav.home")}</Link>
              </li>
              <li>
                <Link href="/about">{t("nav.about")}</Link>
              </li>
              <li
                className={`menu-item-dropdown${dropOpen ? " open" : ""}`}
                ref={dropRef}
                onMouseEnter={() => setDropOpen(true)}
                onMouseLeave={() => setDropOpen(false)}
              >
                <a
                  role="button"
                  tabIndex={0}
                  aria-haspopup="true"
                  aria-expanded={dropOpen}
                  onClick={() => setDropOpen((v) => !v)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setDropOpen((v) => !v);
                    }
                  }}
                >
                  {t("nav.services")}
                  <span aria-hidden>▾</span>
                </a>
                <div className="dropdown-panel" role="menu">
                  {services.map((s) => (
                    <Link key={s.href} href={s.href} role="menuitem">
                      {s.label}
                    </Link>
                  ))}
                </div>
              </li>
              <li>
                <Link href="/#knowledge">{t("nav.knowledge")}</Link>
              </li>
              <li>
                <Link href="/book">{t("nav.publications")}</Link>
              </li>
              <li>
                <Link href="/#contact">{t("nav.contact")}</Link>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  className={`lang-btn${lang === l.code ? " active" : ""}`}
                  onClick={() => setLang(l.code)}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <Link href="/consultation" className="btn btn-gold">
              {t("cta.book")}
            </Link>
            <button
              className="menu-toggle"
              aria-label="Menu"
              onClick={() => setSheetOpen(true)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile sheet */}
      <div className={`sheet${sheetOpen ? " open" : ""}`}>
        <div className="sheet-top">
          <span
            className="abbr"
            style={{ fontFamily: "var(--serif)", fontSize: "1.4rem" }}
          >
            NCB
          </span>
          <button
            className="sheet-close"
            aria-label="Close"
            onClick={() => setSheetOpen(false)}
          >
            ×
          </button>
        </div>
        <Link href="/" onClick={() => setSheetOpen(false)}>
          {t("nav.home")}
        </Link>
        <Link href="/about" onClick={() => setSheetOpen(false)}>
          {t("nav.about")}
        </Link>
        {services.map((s) => (
          <Link key={s.href} href={s.href} onClick={() => setSheetOpen(false)}>
            {s.label}
          </Link>
        ))}
        <Link href="/#knowledge" onClick={() => setSheetOpen(false)}>
          {t("nav.knowledge")}
        </Link>
        <Link href="/#contact" onClick={() => setSheetOpen(false)}>
          {t("nav.contact")}
        </Link>
        <Link
          href="/consultation"
          className="btn btn-gold"
          onClick={() => setSheetOpen(false)}
        >
          {t("cta.book")}
        </Link>
      </div>
    </>
  );
}

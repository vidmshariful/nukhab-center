"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="mark"
              src="/images/nukhab-logo.png"
              alt="Nukhab Center Bangladesh"
            />
            <div className="abbr">Nukhab Center Bangladesh</div>
            <div className="foot-tag">{t("hero.eyebrow")}</div>
            <p>{t("foot.about")}</p>
          </div>
          <div className="foot-col">
            <h4>{t("foot.explore")}</h4>
            <ul>
              <li>
                <Link href="/about">{t("nav.about")}</Link>
              </li>
              <li>
                <Link href="/#services">{t("nav.services")}</Link>
              </li>
              <li>
                <Link href="/#knowledge">{t("nav.knowledge")}</Link>
              </li>
              <li>
                <Link href="/book">{t("nav.publications")}</Link>
              </li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>{t("foot.services")}</h4>
            <ul>
              <li>
                <Link href="/dawah">{t("svc.1.t")}</Link>
              </li>
              <li>
                <Link href="/ruqyah">{t("svc.2.t")}</Link>
              </li>
              <li>
                <Link href="/talim">{t("svc.3.t")}</Link>
              </li>
              <li>
                <Link href="/book">{t("svc.4.t")}</Link>
              </li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>{t("foot.contact")}</h4>
            <ul>
              <li>{t("foot.addr")}</li>
              <li>
                <a href="mailto:info@nukhab.center">info@nukhab.center</a>
              </li>
              <li>
                <a href="#">+880 —— ——— ———</a>
              </li>
            </ul>
            <div className="news">
              <input
                type="email"
                placeholder={t("foot.email")}
                aria-label="Email"
              />
              <button>{t("foot.join")}</button>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>{t("foot.copy")}</span>
          <span className="foot-legal">
            <a href="#">{t("foot.privacy")}</a>
            <a href="#">{t("foot.terms")}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

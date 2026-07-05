"use client";

import Link from "next/link";
import { useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { RevealInit } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import {
  IconKnowledge,
  IconFaith,
  IconService,
  IconDawah,
  IconRuqyah,
  IconTalim,
  IconBook,
} from "@/components/Icons";

export default function Home() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);

  const onHeroMove = (e: React.MouseEvent) => {
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <>
      <SvgDefs />
      <RevealInit />
      <Header />

      <main id="top">
        {/* HERO */}
        <section className="hero" ref={heroRef} onMouseMove={onHeroMove}>
          <div className="hero-glow" />
          <div className="wrap hero-inner">
            <span className="eyebrow">{t("hero.eyebrow")}</span>
            <h1
              className="display"
              dangerouslySetInnerHTML={{ __html: t("hero.title") }}
            />
            <p className="hero-sub">{t("hero.sub")}</p>
            <div className="hero-cta">
              <Link href="/consultation" className="btn btn-gold">
                {t("cta.book")} <span className="arrow">→</span>
              </Link>
              <Link href="/#services" className="btn btn-ghost-l">
                {t("cta.explore")}
              </Link>
            </div>
            <div className="scroll-cue">
              <span>{t("hero.scroll")}</span>
              <span className="line" />
            </div>
          </div>
        </section>
        <div className="arch-edge" />

        {/* PILLARS */}
        <section className="band band-paper" style={{ paddingBlock: 0 }}>
          <div className="wrap">
            <div className="pillars">
              <div className="pillar reveal">
                <IconKnowledge className="pillar-ico" />
                <h3>{t("pillar.1.t")}</h3>
                <p>{t("pillar.1.p")}</p>
              </div>
              <div className="pillar reveal" data-delay="1">
                <IconFaith className="pillar-ico" />
                <h3>{t("pillar.2.t")}</h3>
                <p>{t("pillar.2.p")}</p>
              </div>
              <div className="pillar reveal" data-delay="2">
                <IconService className="pillar-ico" />
                <h3>{t("pillar.3.t")}</h3>
                <p>{t("pillar.3.p")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT / MEANING */}
        <section className="band band-paper" id="about">
          <div className="wrap split">
            <div className="reveal">
              <span className="eyebrow">{t("about.eyebrow")}</span>
              <h2 className="h2" style={{ margin: ".5em 0 .6em" }}>
                {t("about.title")}
              </h2>
              <p className="lead">{t("about.lead")}</p>
              <p className="muted">{t("about.body")}</p>
              <ul className="about-list">
                <li>{t("about.li1")}</li>
                <li>{t("about.li2")}</li>
                <li>{t("about.li3")}</li>
              </ul>
              <Link
                href="/about"
                className="btn btn-gold"
                style={{ marginTop: "1.4rem" }}
              >
                {t("about.cta")} <span className="arrow">→</span>
              </Link>
            </div>
            <div className="reveal" data-delay="1">
              <div className="arch-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-card.jpg"
                  alt="Nukhab Center Bangladesh"
                  className="kufi"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="band band-alt" id="services">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">{t("svc.eyebrow")}</span>
              <h2 className="h2">{t("svc.title")}</h2>
              <p className="lead muted">{t("svc.sub")}</p>
            </div>
            <div className="services-grid">
              <div className="svc reveal">
                <div className="svc-top">
                  <IconDawah className="svc-ico" />
                  <span className="tag">{t("svc.free")}</span>
                </div>
                <h3>{t("svc.1.t")}</h3>
                <p>{t("svc.1.p")}</p>
                <Link href="/dawah" className="svc-link">
                  {t("svc.learn")} <span className="arrow">→</span>
                </Link>
              </div>
              <div className="svc reveal" data-delay="1">
                <div className="svc-top">
                  <IconRuqyah className="svc-ico" />
                </div>
                <h3>{t("svc.2.t")}</h3>
                <p>{t("svc.2.p")}</p>
                <Link href="/ruqyah" className="svc-link">
                  {t("svc.learn")} <span className="arrow">→</span>
                </Link>
              </div>
              <div className="svc reveal" data-delay="2">
                <div className="svc-top">
                  <IconTalim className="svc-ico" />
                </div>
                <h3>{t("svc.3.t")}</h3>
                <p>{t("svc.3.p")}</p>
                <Link href="/talim" className="svc-link">
                  {t("svc.learn")} <span className="arrow">→</span>
                </Link>
              </div>
              <div className="svc reveal" data-delay="3">
                <div className="svc-top">
                  <IconBook className="svc-ico" />
                </div>
                <h3>{t("svc.4.t")}</h3>
                <p>{t("svc.4.p")}</p>
                <Link href="/book" className="svc-link">
                  {t("svc.learn")} <span className="arrow">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* WHY NUKHAB */}
        <section className="band band-ink">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">{t("why.eyebrow")}</span>
              <h2 className="h2">{t("why.title")}</h2>
            </div>
            <div className="why-grid">
              {[1, 2, 3, 4].map((n, i) => (
                <div
                  key={n}
                  className="why-item reveal"
                  data-delay={i > 0 ? String(i) : undefined}
                >
                  <span className="n">{`0${n}`}</span>
                  <div>
                    <h3>{t(`why.${n}.t`)}</h3>
                    <p>{t(`why.${n}.p`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KNOWLEDGE HUB */}
        <section className="band band-paper" id="knowledge">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">{t("kh.eyebrow")}</span>
              <h2 className="h2">{t("kh.title")}</h2>
            </div>
            <div className="articles">
              {[1, 2, 3].map((n, i) => (
                <article
                  key={n}
                  className="article reveal"
                  data-delay={i > 0 ? String(i) : undefined}
                >
                  <span className="cat">{t(`kh.${n}.c`)}</span>
                  <h3>{t(`kh.${n}.t`)}</h3>
                  <div className="meta">{t(`kh.${n}.m`)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PUBLICATIONS */}
        <section className="band band-alt" id="publications">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">{t("pub.eyebrow")}</span>
              <h2 className="h2">{t("pub.title")}</h2>
              <p className="lead muted">{t("pub.sub")}</p>
            </div>
            <div className="pub-row">
              {[1, 2, 3, 4].map((n, i) => (
                <div
                  key={n}
                  className="book-spine reveal"
                  data-delay={i > 0 ? String(i) : undefined}
                >
                  <div className={`cover c${n}`}>
                    <div className="cv-top">{t(`pub.b${n}.k`)}</div>
                    <div>
                      <svg className="cv-emblem" viewBox="0 0 100 100">
                        <use href="#khatim" />
                      </svg>
                      <div className="cv-title">{t(`pub.b${n}.t`)}</div>
                    </div>
                  </div>
                  <div className="b-meta">
                    <div className="b-title">{t(`pub.b${n}.t`)}</div>
                    <div className="b-auth">{t(`pub.b${n}.a`)}</div>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{ textAlign: "center", marginTop: 44 }}
              className="reveal"
            >
              <Link href="/book" className="btn btn-ghost">
                {t("pub.cta")}
                <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* PROGRAM HIGHLIGHT */}
        <section className="band band-ink">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">{t("prog.eyebrow")}</span>
            </div>
            <div className="program reveal">
              <div className="date">
                <div className="d">14</div>
                <div className="m">{t("prog.month")}</div>
              </div>
              <div>
                <h3>{t("prog.t")}</h3>
                <p>{t("prog.p")}</p>
              </div>
              <Link href="/dawah" className="btn btn-gold">
                {t("prog.cta")}
              </Link>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">{t("tst.eyebrow")}</span>
              <h2 className="h2">{t("tst.title")}</h2>
            </div>
            <div className="quotes">
              {[1, 2, 3].map((n, i) => (
                <figure
                  key={n}
                  className="quote reveal"
                  data-delay={i > 0 ? String(i) : undefined}
                >
                  <span className="mark">“</span>
                  <p>{t(`tst.${n}.q`)}</p>
                  <figcaption className="who">{t(`tst.${n}.w`)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* SUPPORT STRIP */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="support reveal">
              <svg className="kufi" viewBox="0 0 100 100">
                <use href="#khatim" />
              </svg>
              <div className="support-copy">
                <h2>{t("sup.t")}</h2>
                <p>{t("sup.p")}</p>
                <ul className="support-points">
                  <li>{t("sup.p1")}</li>
                  <li>{t("sup.p2")}</li>
                  <li>{t("sup.p3")}</li>
                </ul>
              </div>
              <Link href="/donate" className="btn btn-gold">
                {t("sup.cta")} <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

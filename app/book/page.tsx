"use client";

import {
  IconBook,
  IconMoon,
  IconGrad,
  IconChild,
  IconDoc,
  IconKnowledge,
} from "@/components/Icons";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { RevealInit } from "@/components/Reveal";

const CATEGORIES = [
  [IconKnowledge, "Aqidah", "Books on Tawheed, Iman, Shirk, and correct belief."],
  [IconBook, "Fiqh", "Prayer, Zakat, Hajj, family matters, and practical rulings."],
  [IconMoon, "Tazkiyah", "Purification of the soul, character, and spiritual development."],
  [IconGrad, "Student Resources", "Course notes, worksheets, study guides, and class materials."],
  [IconChild, "Children’s Books", "Simple Islamic stories and learning materials for children."],
  [IconDoc, "Free PDF Library", "Beneficial downloadable Islamic books and booklets."],
] as const;

const BOOKS = [
  { cls: "c1", cover: "The Book of Tawheed", title: "The Book of Tawheed", author: "Author: NCB Research Team", tags: ["English", "PDF Available"] },
  { cls: "c2", cover: "Daily Du‘ā & Adhkār", title: "Daily Du‘ā & Adhkār", author: "Author: Nukhab Publications", tags: ["Bangla", "Print"] },
  { cls: "c4", cover: "Ta‘līm Student Notes", title: "Ta‘līm Student Notes", author: "Course material for NCB students.", tags: ["English", "Bangla"] },
];

export default function BookPage() {
  return (
    <>
      <SvgDefs />
      <RevealInit />
      <Header />

      <main>
        {/* HERO */}
        <section className="page-hero">
          <div className="wrap page-hero-grid">
            <div>
              <span className="eyebrow">Nukhab Publications</span>
              <h1>Authentic Islamic Books &amp; Educational Resources</h1>
              <p>
                Publishing authentic Islamic books in English, Bangla, and
                Arabic—available in both print and digital formats under the
                Nukhab Publications imprint.
              </p>
              <div className="page-hero-cta">
                <a href="#books" className="btn btn-gold">
                  Browse Books <span className="arrow">→</span>
                </a>
                <a href="#library" className="btn btn-ghost-l">
                  Free PDF Library
                </a>
              </div>
            </div>
            <div className="info-card">
              <h3>Knowledge that Benefits</h3>
              <p>
                Read, learn, practice and spread authentic Islamic knowledge
                through carefully prepared books, booklets, notes, and study
                resources.
              </p>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="band band-paper" id="categories">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Publication Categories</span>
              <h2 className="h2">Organized Islamic resources</h2>
              <p className="lead muted">
                For students, families, and sincere seekers of knowledge.
              </p>
            </div>
            <div className="grid-3">
              {CATEGORIES.map(([Icon, t, d], i) => (
                <div className="tile reveal" data-delay={i % 3 ? String(i % 3) : undefined} key={t as string}>
                  <div className="ico">
                    <Icon />
                  </div>
                  <h3>{t as string}</h3>
                  <p>{d as string}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED BOOKS */}
        <section className="band band-alt" id="books">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Featured Books</span>
              <h2 className="h2">From our press</h2>
              <p className="lead muted">
                A growing catalogue of authentic, carefully reviewed titles.
              </p>
            </div>
            <div className="grid-3">
              {BOOKS.map((b, i) => (
                <div className="card reveal" data-delay={i % 3 ? String(i % 3) : undefined} key={b.title} style={{ padding: 0, overflow: "hidden" }}>
                  <div
                    className={`cover ${b.cls}`}
                    style={{
                      height: 230,
                      display: "grid",
                      placeItems: "center",
                      color: "var(--gold-300)",
                      fontFamily: "var(--serif)",
                      fontSize: "1.6rem",
                      textAlign: "center",
                      padding: 25,
                    }}
                  >
                    {b.cover}
                  </div>
                  <div style={{ padding: 26 }}>
                    <h3 style={{ fontSize: "1.35rem", marginBottom: ".3em" }}>
                      {b.title}
                    </h3>
                    <p className="muted" style={{ marginBottom: 12 }}>
                      {b.author}
                    </p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                      {b.tags.map((tg) => (
                        <span className="chip" key={tg}>
                          {tg}
                        </span>
                      ))}
                    </div>
                    <a href="#" className="svc-link">
                      View Details <span className="arrow">→</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIGITAL LIBRARY */}
        <section className="band band-paper" id="library">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Digital Library</span>
              <h2 className="h2">Access Islamic resources in multiple formats</h2>
            </div>
            <div className="grid-4">
              {[
                ["PDF", "Downloadable books and booklets."],
                ["EPUB", "Digital reading format for devices."],
                ["Print", "Physical copies and printed editions."],
                ["Audiobook", "Future audio learning resources."],
              ].map(([t, d], i) => (
                <div className="mini reveal" data-delay={i > 0 ? String(i) : undefined} key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="band band-alt">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Why Nukhab Publications?</span>
              <h2 className="h2">Built to benefit, made to last</h2>
            </div>
            <div className="grid-5">
              {[
                "Authentic References",
                "Qur’an & Sunnah Based",
                "Scholar Reviewed",
                "Student Friendly",
                "Beautiful Design",
              ].map((m) => (
                <div className="method-item" key={m}>
                  {m}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AUTHOR SUBMISSION */}
        <section className="band band-paper" id="submit">
          <div className="wrap form-wrap">
            <div className="form-aside">
              <h2 className="h2">Author Submission</h2>
              <p>
                Want to publish your Islamic manuscript under Nukhab
                Publications? Submit your proposal and our team will review it.
              </p>
            </div>
            <form className="ncb-form" onSubmit={(e) => e.preventDefault()}>
              <div className="field">
                <label>Full Name</label>
                <input type="text" placeholder="Your full name" />
              </div>
              <div className="field">
                <label>Email / WhatsApp</label>
                <input type="text" placeholder="Contact information" />
              </div>
              <div className="field-2">
                <div className="field">
                  <label>Manuscript Type</label>
                  <select defaultValue="Book">
                    <option>Book</option>
                    <option>Booklet</option>
                    <option>Course Notes</option>
                    <option>Children’s Book</option>
                    <option>Translation</option>
                  </select>
                </div>
                <div className="field">
                  <label>Language</label>
                  <select defaultValue="English">
                    <option>English</option>
                    <option>Bangla</option>
                    <option>Arabic</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Short Description</label>
                <textarea placeholder="Tell us about your manuscript" />
              </div>
              <button className="btn btn-gold" type="submit">
                Submit Proposal
              </button>
            </form>
          </div>
        </section>

        {/* CTA */}
        <section className="band band-ink">
          <div className="wrap closing reveal">
            <div className="divider">
              <span />
            </div>
            <h2 className="h2">Knowledge that benefits never ends.</h2>
            <p>Read, learn, practice and spread authentic Islamic knowledge.</p>
            <div className="cta-row">
              <a href="#books" className="btn btn-gold">
                Browse Publications <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

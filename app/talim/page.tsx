"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { RevealInit } from "@/components/Reveal";

const FEE = (
  <div className="fee-grid">
    <div className="fee-dark">
      <h3>Fee Structure</h3>
      <p>
        Monthly Fee: <strong>৳3,000</strong>
      </p>
      <p>
        Total for 6 Months: <strong>৳18,000</strong>
      </p>
      <p>
        Discount Amount: <strong>৳2,700</strong>
      </p>
      <p>Payment System: Every 6 months, twice per year.</p>
    </div>
    <div className="fee-final">
      <span className="offer">Special Offer · 15% Discount</span>
      <p>Final Payable for 6 Months</p>
      <div className="price">৳15,300</div>
    </div>
  </div>
);

const TABS = [
  { id: "minhaj", label: "Minhajul Muslim" },
  { id: "arabic", label: "Arabic Language" },
  { id: "aqidah", label: "Aqīdah" },
];

export default function TalimPage() {
  const [tab, setTab] = useState("minhaj");

  return (
    <>
      <SvgDefs />
      <RevealInit />
      <Header />

      <main>
        {/* HERO */}
        <section className="page-hero">
          <div className="wrap">
            <span className="eyebrow">Knowledge · Faith · Service</span>
            <h1>Seeking authentic Islamic knowledge?</h1>
            <p>
              Start your journey with NCB through a structured path to authentic
              knowledge, character building, Arabic understanding, and sound
              Aqīdah.
            </p>
            <div className="page-hero-cta">
              <a href="#programs" className="btn btn-gold">
                Explore Programs <span className="arrow">→</span>
              </a>
              <a href="#apply" className="btn btn-ghost-l">
                Apply Now
              </a>
            </div>
            <div className="pillars" style={{ marginTop: 56, borderColor: "rgba(226,192,121,.35)" }}>
              <div className="pillar" style={{ borderColor: "rgba(226,192,121,.25)" }}>
                <h3 style={{ color: "var(--gold-300)" }}>Knowledge</h3>
                <p style={{ color: "rgba(251,248,241,.7)" }}>
                  Structured Ta‘līm rooted in Qur’an, Sunnah, and guided study.
                </p>
              </div>
              <div className="pillar" style={{ borderColor: "rgba(226,192,121,.25)" }}>
                <h3 style={{ color: "var(--gold-300)" }}>Faith</h3>
                <p style={{ color: "rgba(251,248,241,.7)" }}>
                  Strengthening connection with Allah through belief, worship,
                  and reflection.
                </p>
              </div>
              <div className="pillar" style={{ borderColor: "rgba(226,192,121,.25)" }}>
                <h3 style={{ color: "var(--gold-300)" }}>Service</h3>
                <p style={{ color: "rgba(251,248,241,.7)" }}>
                  Building people who benefit their families, community, and
                  Ummah.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="band band-paper" id="overview">
          <div className="wrap split">
            <div className="reveal">
              <span className="eyebrow">Program Overview</span>
              <h2 className="h2" style={{ margin: ".4em 0 .5em" }}>
                A Structured Path to Authentic Knowledge
              </h2>
              <p className="muted">
                The NCB Ta‘līm Program is designed to build foundational Islamic
                knowledge, strong character, and a meaningful connection with
                Wahi. Students learn through guided classes, revision,
                memorization, practical implementation, and teacher-led
                follow-up.
              </p>
            </div>
            <div className="card reveal" data-delay="1">
              <h3>Every student receives</h3>
              <div style={{ display: "grid", gap: 14, marginTop: 10 }}>
                {[
                  "Structured weekly classroom learning.",
                  "PDF learning materials and guided notes.",
                  "Daily follow-up, homework, revision and Q&A.",
                  "Monthly tests, evaluation and practical application.",
                ].map((txt, i) => (
                  <div
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "40px 1fr",
                      gap: 12,
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        background: "var(--ink)",
                        color: "var(--gold-300)",
                        borderRadius: 10,
                        display: "grid",
                        placeItems: "center",
                        fontWeight: 700,
                        fontFamily: "var(--serif)",
                      }}
                    >
                      {i + 1}
                    </span>
                    <p style={{ margin: 0 }}>{txt}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMS */}
        <section className="band band-alt" id="programs">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Our Programs</span>
              <h2 className="h2">Three programs. One standard.</h2>
              <p className="lead muted">
                Choose a program and view its subjects, schedule, learning
                outcomes, and fees.
              </p>
            </div>

            <div className="tabs">
              {TABS.map((tb) => (
                <button
                  key={tb.id}
                  className={`tab-btn${tab === tb.id ? " active" : ""}`}
                  onClick={() => setTab(tb.id)}
                >
                  {tb.label}
                </button>
              ))}
            </div>

            {/* MINHAJ */}
            {tab === "minhaj" && (
              <div className="course-card">
                <div className="course-top">
                  <div>
                    <h2>Minhajul Muslim — 1 Year Course</h2>
                    <p>
                      Foundational Islamic knowledge, character building, and
                      Wahi connection.
                    </p>
                  </div>
                  <span className="badge-line">
                    Friday &amp; Saturday · 7:00 AM – 11:00 AM
                  </span>
                </div>

                <div className="subject-grid">
                  <div className="subject">
                    <h4>Qur’an, Tajweed &amp; Hifz</h4>
                    <p className="book">
                      Core Book: Qawāʿid al-Qurʾān by Nadiyatul Quran
                    </p>
                    <p>
                      Reading accuracy, Tajwīd application, and memorization of
                      Juz 30.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Adab, Akhlaq &amp; Character</h4>
                    <p className="book">Core Book: Al-Adab al-Mufrad</p>
                    <p>
                      Prophetic manners with practical examples, guided
                      discussions, and habit development.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Hadith Studies &amp; Memorization</h4>
                    <p className="book">
                      Al-Arba&apos;in al-Nawawiyyah + 110 selected Hadith from
                      Mishkāt
                    </p>
                    <p>
                      Memorization, meaning, explanation, and practical
                      application of 150 essential Hadith.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Du‘ā &amp; Daily Adhkār</h4>
                    <p className="book">Core Book: Al-Adhkār</p>
                    <p>
                      Memorization of 50 selected Du‘ā with meaning, explanation,
                      and daily practice.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Arabic Language — Beginner</h4>
                    <p className="book">
                      Reading, writing, vocabulary, and introductory grammar
                    </p>
                    <p>
                      Build confidence in basic Arabic texts, sentences, and
                      expressions.
                    </p>
                  </div>
                </div>

                <div className="table-wrap">
                  <table>
                    <tbody>
                      <tr>
                        <th>Time</th>
                        <th>Subject</th>
                        <th>Focus</th>
                      </tr>
                      {[
                        ["7:00 – 7:40", "Qur’an Tilawah & Tajweed", "New lesson + guided practice"],
                        ["7:40 – 8:20", "Hifz — Juz 30", "New memorization + Sabak listening"],
                        ["8:20 – 8:40", "Break / Tiffin", "Short break"],
                        ["8:45 – 9:20", "Hadith Studies", "Memorization + meaning & explanation"],
                        ["9:20 – 9:45", "Du‘ā", "Daily supplications + practical application"],
                        ["9:45 – 10:15", "Akhlaq & Character", "Manners training + real-life examples"],
                        ["10:15 – 11:00", "Arabic Language", "Reading, writing, vocabulary + basic speaking"],
                        ["Final 5–10 min", "Follow-up", "Homework check, revision, Q&A"],
                      ].map((row) => (
                        <tr key={row[0]}>
                          <td>{row[0]}</td>
                          <td>{row[1]}</td>
                          <td>{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="includes">
                  {[
                    ["Qur’an & Tajweed", "Correct pronunciation, Makharij, and Tajweed rules."],
                    ["Hifz — Juz 30", "Structured memorization and revision."],
                    ["150 Hadith", "Meaning and practical life application."],
                    ["50 Daily Du‘ā", "Essential supplications for everyday life."],
                    ["Akhlaq Training", "Islamic manners and discipline."],
                    ["Arabic Beginner", "Foundation for Qur’an understanding."],
                  ].map(([t, d]) => (
                    <div className="include" key={t}>
                      <strong>{t}</strong>
                      <br />
                      {d}
                    </div>
                  ))}
                </div>

                <div id="fees">{FEE}</div>
              </div>
            )}

            {/* ARABIC */}
            {tab === "arabic" && (
              <div className="course-card">
                <div className="course-top">
                  <div>
                    <h2>Arabic Language — 2 Year Course</h2>
                    <p>
                      Develop reading, writing, and understanding skills to
                      access Islamic texts directly.
                    </p>
                  </div>
                  <span className="badge-line">
                    Evening Session · After Maghrib · 1 Hour 30 Minutes
                  </span>
                </div>
                <div className="subject-grid">
                  <div className="subject">
                    <h4>Madinah Arabic Series</h4>
                    <p>
                      Structured syllabus covering grammar, vocabulary, and
                      sentence formation.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Supporting Materials</h4>
                    <p>
                      Additional books, practice sheets, exercises, worksheets,
                      and guided lessons.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Skills Development</h4>
                    <p>
                      Reading Arabic texts fluently, writing correctly, and
                      understanding basic to intermediate Arabic.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Program Vision</h4>
                    <p>
                      Understand Qur’an and Hadith directly through Arabic and
                      prepare for higher Islamic studies.
                    </p>
                  </div>
                </div>
                {FEE}
              </div>
            )}

            {/* AQIDAH */}
            {tab === "aqidah" && (
              <div className="course-card">
                <div className="course-top">
                  <div>
                    <h2>Aqīdah — Faith Development 1 Year Course</h2>
                    <p>
                      Establish correct Islamic belief based on Qur’an and
                      authentic Sunnah.
                    </p>
                  </div>
                  <span className="badge-line">
                    Friday &amp; Saturday · After ‘Ishā’ · 1 Hour 30 Minutes
                  </span>
                </div>
                <div className="subject-grid">
                  <div className="subject">
                    <h4>Al-Mufīd fī Muhimmāt at-Tawḥīd</h4>
                    <p>
                      Fundamental concepts of Tawḥīd explained in a simple and
                      structured manner.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Aqidah al-Tahawiyyah</h4>
                    <p>
                      Classical text covering the beliefs of Ahl al-Sunnah
                      wal-Jamā‘ah.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Course Focus</h4>
                    <p>
                      Tawḥīd, Iman essentials, refutation of misconceptions, and
                      strengthening faith with evidence.
                    </p>
                  </div>
                  <div className="subject">
                    <h4>Learning Outcomes</h4>
                    <p>
                      Clear understanding of Islamic beliefs and ability to
                      distinguish between sahih and batil aqidah.
                    </p>
                  </div>
                </div>
                {FEE}
              </div>
            )}
          </div>
        </section>

        {/* METHOD */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Learning System</span>
              <h2 className="h2">Guided learning, not random study.</h2>
            </div>
            <div className="method-grid">
              {[
                "Daily Follow-up",
                "Homework",
                "Monthly Tests",
                "PDF Materials",
                "Guided Classroom",
              ].map((m) => (
                <div className="method-item" key={m}>
                  {m}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="band band-ink" id="apply">
          <div className="wrap closing reveal">
            <div className="divider">
              <span />
            </div>
            <h2 className="h2">Knowledge · Faith · Service</h2>
            <p>
              Begin your structured Islamic learning journey with Nukhab Center
              Bangladesh.
            </p>
            <div className="cta-row">
              <Link href="/consultation" className="btn btn-gold">
                Apply Now <span className="arrow">→</span>
              </Link>
              <a
                href="https://wa.me/8801XXXXXXXXX"
                className="btn btn-ghost-l"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

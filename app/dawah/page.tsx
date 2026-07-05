"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { RevealInit } from "@/components/Reveal";

export default function DawahPage() {
  return (
    <>
      <SvgDefs />
      <RevealInit />
      <Header />

      <main>
        {/* HERO */}
        <section className="page-hero">
          <div className="wrap">
            <span className="eyebrow-pill" style={{ marginBottom: 20 }}>
              Free • Weekly • Ongoing
            </span>
            <h1 style={{ marginTop: 20 }}>Halaqah Program</h1>
            <p>
              An advanced learning circle designed for students to deepen their
              understanding of Islam through interactive discussions, reflection,
              and practical implementation.
            </p>
            <div className="page-hero-cta">
              <a href="#register" className="btn btn-gold">
                Register Now <span className="arrow">→</span>
              </a>
              <a href="#focus" className="btn btn-ghost-l">
                Program Details
              </a>
            </div>
          </div>
        </section>

        {/* PROGRAM DETAIL CARDS */}
        <section className="band band-paper" id="focus">
          <div className="wrap">
            <div className="grid-2">
              <div className="card reveal">
                <h3>Program Schedule</h3>
                <p className="muted" style={{ margin: 0 }}>
                  <strong style={{ color: "var(--ink)" }}>Starting Date:</strong>{" "}
                  To be announced
                  <br />
                  <strong style={{ color: "var(--ink)" }}>Day:</strong> Weekly
                  session
                  <br />
                  <strong style={{ color: "var(--ink)" }}>Time:</strong> To be
                  announced
                  <br />
                  <strong style={{ color: "var(--ink)" }}>Duration:</strong>{" "}
                  Ongoing
                  <br />
                  <strong style={{ color: "var(--ink)" }}>Mode:</strong> On-site
                  / Online
                  <br />
                  <strong style={{ color: "var(--ink)" }}>Location:</strong>{" "}
                  Nukhab Center Bangladesh
                </p>
              </div>

              <div className="card reveal" data-delay="1">
                <h3>Focus Areas</h3>
                <div style={{ display: "grid", gap: 16, marginTop: 8 }}>
                  {[
                    [
                      "Deep Study of Qur’an & Hadith",
                      "Reflective discussion and deeper understanding.",
                    ],
                    [
                      "Spiritual Development (Tazkiyah)",
                      "Purification of the heart and strengthening connection with Allah.",
                    ],
                    [
                      "Q&A with Teachers",
                      "Open sessions to clarify doubts and discuss important Masā’il.",
                    ],
                    [
                      "Practical Implementation",
                      "Applying knowledge in daily life.",
                    ],
                  ].map(([t, d]) => (
                    <div key={t}>
                      <strong style={{ color: "var(--ink)", display: "block" }}>
                        {t}
                      </strong>
                      <span className="muted">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card reveal">
                <h3>Objectives</h3>
                <ul>
                  <li>Strengthen connection with the Qur’an and Sunnah.</li>
                  <li>Develop deeper Islamic insight.</li>
                  <li>Build consistency in ‘Amal.</li>
                  <li>Encourage thoughtful discussion and reflection.</li>
                </ul>
              </div>

              <div className="card reveal" data-delay="1">
                <h3>Learning Environment</h3>
                <ul>
                  <li>Open discussion-based Halaqah.</li>
                  <li>Interactive and student-friendly sessions.</li>
                  <li>Spiritual and reflective atmosphere.</li>
                  <li>Guidance from experienced teachers.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* REGISTRATION FORM */}
        <section className="band band-alt" id="register">
          <div className="wrap form-wrap">
            <div className="form-aside">
              <h2 className="h2">Register for the Halaqah</h2>
              <p>
                Please complete the form to apply for the Advanced Halaqah
                Program. Our team will reach out with next steps.
              </p>
              <div className="form-note">
                Free to attend · Open to sincere seekers of knowledge · On-site
                &amp; online.
              </div>
            </div>

            <form className="ncb-form" onSubmit={(e) => e.preventDefault()}>
              <div className="field-2">
                <div className="field">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your full name" />
                </div>
                <div className="field">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="Your phone number" />
                </div>
              </div>
              <div className="field-2">
                <div className="field">
                  <label>Email Address</label>
                  <input type="email" placeholder="Your email address" />
                </div>
                <div className="field">
                  <label>Age</label>
                  <input type="number" placeholder="Your age" />
                </div>
              </div>
              <div className="field-2">
                <div className="field">
                  <label>Gender</label>
                  <select defaultValue="">
                    <option value="" disabled>
                      Select gender
                    </option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div className="field">
                  <label>Preferred Mode</label>
                  <select defaultValue="On-site">
                    <option>On-site</option>
                    <option>Online</option>
                    <option>Either</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Previous Islamic Studies</label>
                <input type="text" placeholder="Optional" />
              </div>
              <div className="field">
                <label>Why do you want to join?</label>
                <textarea placeholder="Write your answer here" />
              </div>
              <button className="btn btn-gold" type="submit">
                Submit Registration
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

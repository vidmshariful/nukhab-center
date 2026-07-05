"use client";

import { useState, useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { RevealInit } from "@/components/Reveal";
import { IconHeal, IconMoon, IconMosque } from "@/components/Icons";

type Pkg = { title: string; days: string; price: string } | null;

const PACKAGES = [
  {
    cls: "p1",
    label: "Starter Healing",
    days: "10",
    discount: "10% Discount Available",
    choose: "Choose Starter",
    points: [
      "Ruqyah Shariah-Compliant",
      "Consultancy & expert guidance",
      "Quran pora shuddho",
      "Aqidah education",
      "Bashar kaj daily tasks",
      "Report khata progress tracking",
    ],
  },
  {
    cls: "p2",
    label: "Guided Healing",
    days: "20",
    discount: "15% Discount Available",
    choose: "Choose Guided",
    points: [
      "Ruqyah Shariah-Compliant",
      "Consultancy & expert guidance",
      "Quran pora shuddho",
      "Aqidah education",
      "Bashar kaj daily tasks",
      "Report khata progress tracking",
      "Regular follow-up guidance",
    ],
  },
  {
    cls: "p3",
    label: "Complete Healing",
    days: "30",
    discount: "20% Discount Available",
    choose: "Choose Complete",
    points: [
      "Ruqyah Shariah-Compliant",
      "Consultancy & expert guidance",
      "Quran pora shuddho",
      "Aqidah education",
      "Bashar kaj daily tasks",
      "Report khata progress tracking",
      "Priority support & deep guidance",
    ],
  },
];

export default function RuqyahPage() {
  const [modal, setModal] = useState<Pkg>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  const proceed = () => {
    const pkg = modal?.title ?? "";
    setModal(null);
    const sel = selectRef.current;
    if (sel) {
      for (let i = 0; i < sel.options.length; i++) {
        if (sel.options[i].textContent?.includes(pkg)) {
          sel.selectedIndex = i;
          break;
        }
      }
    }
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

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
              <span className="eyebrow">
                Shariah-Compliant • Trusted • Responsible
              </span>
              <h1>Looking for Sunnah-based Wellness Support?</h1>
              <p>
                We are here with Ruqyah, Hijama, and responsible care — guided by
                Qur’an, Sunnah, privacy, and professionalism.
              </p>
              <div className="checks">
                <div>Shariah-Compliant</div>
                <div>Safe &amp; Professional</div>
                <div>Healing with Qur’an &amp; Sunnah</div>
                <div>Porda Maintained</div>
              </div>
              <a href="#form" className="btn btn-gold">
                Book a Ruqyah Session <span className="arrow">→</span>
              </a>
            </div>
            <div className="info-card">
              <h3>One Day Ruqyah Available</h3>
              <p>
                Need support even for one day? You can book a focused Ruqyah
                session according to your need.
              </p>
              <button
                className="btn btn-ghost-l"
                style={{ marginTop: 20 }}
                onClick={() =>
                  setModal({
                    title: "One Day Ruqyah",
                    days: "1 Day",
                    price: "৳3000",
                  })
                }
              >
                Book One Day Ruqyah
              </button>
            </div>
          </div>
        </section>

        {/* PACKAGES */}
        <section className="band band-paper" id="packages">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Ruqyah Packages</span>
              <h2 className="h2">Our Ruqyah &amp; Islamic Learning Packages</h2>
              <p className="lead muted">
                Healing with Qur’an. Guidance for life. Choose the package
                according to your need and condition.
              </p>
            </div>

            <div className="packages">
              {PACKAGES.map((p) => (
                <div className={`package ${p.cls} reveal`} key={p.label}>
                  <div className="label">{p.label}</div>
                  <div className="days">
                    <strong>{p.days}</strong> <span>Days</span>
                    <p>Program</p>
                  </div>
                  <ul>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="price-box">
                    <strong>৳3000</strong> / day
                    <span className="discount">{p.discount}</span>
                  </div>
                  <button
                    className="btn btn-gold"
                    onClick={() =>
                      setModal({
                        title: p.label,
                        days: `${p.days} Days`,
                        price: "৳3000",
                      })
                    }
                  >
                    {p.choose}
                  </button>
                </div>
              ))}
            </div>

            <div className="info-strip">
              <div>
                <strong>Session Duration</strong>2 Hours
              </div>
              <div>
                <strong>For One Person</strong>One-to-One
              </div>
              <div>
                <strong>Reports & Follow-up</strong>Included
              </div>
              <div>
                <strong>Bashar Kaj</strong>Included
              </div>
            </div>
          </div>
        </section>

        {/* FREE SESSION */}
        <section className="band band-alt" id="free">
          <div className="wrap">
            <div className="free-box reveal">
              <div className="badge">
                FREE
                <br />
                FOR ALL
              </div>
              <div>
                <h2 className="h2">Free Ruqyah Session</h2>
                <p style={{ fontWeight: 600, color: "var(--gold-300)" }}>
                  Open for everyone — no fee, just sincere healing.
                </p>
                <p>
                  Everyone is welcome to attend our free Ruqyah session and seek
                  healing with the Words of Allah.
                </p>
              </div>
              <div className="free-list">
                <div>Open to men, women &amp; children</div>
                <div>No registration needed</div>
                <div>Porda maintenance will be respected</div>
                <div>Invite others, earn rewards</div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="band band-paper" id="services">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Our Services</span>
              <h2 className="h2">Responsible Islamic wellness support</h2>
              <p className="lead muted">
                Delivered with care, privacy, and sincerity.
              </p>
            </div>
            <div className="grid-3">
              <div className="tile reveal">
                <div className="ico">
                  <IconHeal />
                </div>
                <h3>Ruqyah</h3>
                <p>
                  Healing through Qur’an and authentic supplications for
                  spiritual and emotional wellness.
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "16px 0 0",
                    color: "var(--muted)",
                    fontSize: ".92rem",
                  }}
                >
                  <li>One day or more</li>
                  <li>In-person / online</li>
                  <li>For all ages</li>
                </ul>
              </div>
              <div className="tile reveal" data-delay="1">
                <div className="ico">
                  <IconMoon />
                </div>
                <h3>Hijama</h3>
                <p>
                  Sunnah-based cupping care with hygiene, safety, and
                  responsible practice.
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "16px 0 0",
                    color: "var(--muted)",
                    fontSize: ".92rem",
                  }}
                >
                  <li>Trained practitioner</li>
                  <li>Hygienic &amp; safe</li>
                  <li>Separate arrangement</li>
                </ul>
              </div>
              <div className="tile reveal" data-delay="2">
                <div className="ico">
                  <IconMosque />
                </div>
                <h3>Porda Maintenance</h3>
                <p>
                  We maintain privacy, separation, and a respectful environment
                  for brothers and sisters.
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "16px 0 0",
                    color: "var(--muted)",
                    fontSize: ".92rem",
                  }}
                >
                  <li>Separate sections</li>
                  <li>Clean &amp; respectful space</li>
                  <li>Confidential care</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST */}
        <section className="band band-alt">
          <div className="wrap grid-4">
            {[
              ["Qur’an & Sunnah Based", "Every service is guided by authentic Islamic principles."],
              ["Responsible Care", "We focus on privacy, respect, and ethical support."],
              ["Confidential", "Your matter will be handled with dignity."],
              ["Dua & Follow-up", "We encourage dua, practice, and follow-up."],
            ].map(([t, d], i) => (
              <div className="mini reveal" data-delay={i > 0 ? String(i) : undefined} key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">How It Works</span>
              <h2 className="h2">Four simple steps</h2>
            </div>
            <div className="process">
              {[
                ["1", "Consult", "Share your problem with our team."],
                ["2", "Choose Service", "Select Ruqyah, Hijama, or support."],
                ["3", "Attend Session", "Join in person or online as scheduled."],
                ["4", "Follow-up", "Continue dua, care, and guidance."],
              ].map(([n, t, d], i) => (
                <div className="step reveal" data-delay={i > 0 ? String(i) : undefined} key={n}>
                  <div className="num">{n}</div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOOKING FORM */}
        <section className="band band-alt" id="form" ref={formRef}>
          <div className="wrap form-wrap">
            <div className="form-aside">
              <h2 className="h2">Book Your Session</h2>
              <p>
                Fill up the form carefully. Our team will contact you for
                confirmation and schedule.
              </p>
              <div className="form-note">
                Note: Healing is from Allah alone. Ruqyah and care are only
                means. We do not promise guaranteed results.
              </div>
            </div>

            <form
              className="ncb-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="field">
                <label>Full Name</label>
                <input type="text" placeholder="Your full name" />
              </div>
              <div className="field">
                <label>Phone / WhatsApp Number</label>
                <input type="tel" placeholder="+880" />
              </div>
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
                <label>Select Package / Service</label>
                <select ref={selectRef} defaultValue="Starter Healing — 10 Days">
                  <option>Starter Healing — 10 Days</option>
                  <option>Guided Healing — 20 Days</option>
                  <option>Complete Healing — 30 Days</option>
                  <option>One Day Ruqyah</option>
                  <option>Free Ruqyah Session</option>
                  <option>Hijama</option>
                  <option>Porda Maintenance / Guidance</option>
                </select>
              </div>
              <div className="field">
                <label>Preferred Mode</label>
                <select defaultValue="In-person">
                  <option>In-person</option>
                  <option>Online</option>
                  <option>Not sure</option>
                </select>
              </div>
              <div className="field">
                <label>Briefly describe your concern</label>
                <textarea placeholder="Write here..." />
              </div>
              <button className="btn btn-gold" type="submit">
                Submit Request
              </button>
            </form>
          </div>
        </section>

        {/* CTA */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="cta-inline reveal">
              <div>
                <h2 className="h2">Have Questions?</h2>
                <p>
                  We are here to help you with care, privacy, and sincere
                  guidance.
                </p>
              </div>
              <a href="https://wa.me/8801XXXXXXXXX" className="btn btn-gold">
                Contact on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* PACKAGE MODAL */}
      <div className={`modal${modal ? " open" : ""}`} onClick={() => setModal(null)}>
        <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
          <div className="modal-head">
            <div>
              <div className="modal-title">{modal?.title}</div>
              <div className="modal-meta">
                {modal?.days} • {modal?.price}
              </div>
            </div>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>
              Close
            </button>
          </div>
          <p className="muted">
            You chose this package. Click “Proceed to Booking” to continue to the
            booking form with this selection pre-chosen.
          </p>
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setModal(null)}>
              Cancel
            </button>
            <button className="btn btn-gold" onClick={proceed}>
              Proceed to Booking
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

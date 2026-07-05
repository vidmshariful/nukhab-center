"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { RevealInit } from "@/components/Reveal";
import { IconGrad, IconHeal, IconMosque, IconBook } from "@/components/Icons";

const TYPES = [
  [IconGrad, "Ta‘līm", "Learning programs, admission, Arabic, Aqīdah."],
  [IconHeal, "Ruqyah", "Ruqyah, counselling, wellness support."],
  [IconMosque, "Da‘wah", "Community support, guidance, programs."],
  [IconBook, "Publications", "Books, manuscripts, PDFs, resources."],
] as const;

export default function ConsultationPage() {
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
              <span className="eyebrow">NCB Consultation</span>
              <h1>Book a Consultation</h1>
              <p>
                Speak with NCB for Islamic learning, Ruqyah support, Da‘wah
                guidance, publications, or general inquiry.
              </p>
              <div className="page-hero-cta">
                <a href="#form" className="btn btn-gold">
                  Fill the Form <span className="arrow">→</span>
                </a>
                <a
                  href="https://wa.me/8801XXXXXXXXX"
                  className="btn btn-ghost-l"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
            <div className="info-card">
              <h3>Private · Respectful · Responsible</h3>
              <p>
                Your information will be handled with confidentiality and used
                only for consultation scheduling.
              </p>
            </div>
          </div>
        </section>

        {/* TYPES */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">What do you need help with?</span>
              <h2 className="h2">Choose your consultation type</h2>
              <p className="lead muted">Select the option that fits your need.</p>
            </div>
            <div className="grid-4">
              {TYPES.map(([Icon, t, d], i) => (
                <div className="tile reveal" data-delay={i > 0 ? String(i) : undefined} key={t as string}>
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

        {/* FORM */}
        <section className="band band-alt" id="form">
          <div className="wrap form-wrap">
            <div className="form-aside">
              <h2 className="h2">Consultation Request</h2>
              <p>
                Fill in your details. Our team will contact you to confirm the
                schedule.
              </p>
              <div className="form-note">
                For urgent matters, contact us directly through WhatsApp.
              </div>
            </div>

            <form className="ncb-form" onSubmit={(e) => e.preventDefault()}>
              <div className="field-2">
                <div className="field">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your full name" required />
                </div>
                <div className="field">
                  <label>Phone / WhatsApp</label>
                  <input type="tel" placeholder="+880" required />
                </div>
              </div>
              <div className="field-2">
                <div className="field">
                  <label>Email (optional)</label>
                  <input type="email" placeholder="example@email.com" />
                </div>
                <div className="field">
                  <label>Gender</label>
                  <select defaultValue="" required>
                    <option value="" disabled>
                      Select gender
                    </option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Consultation Type</label>
                <select defaultValue="" required>
                  <option value="" disabled>
                    Select one
                  </option>
                  <option>Islamic Learning / Ta‘līm</option>
                  <option>Ruqyah & Counselling</option>
                  <option>Da‘wah / Community Support</option>
                  <option>Publications / Manuscript Inquiry</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div className="field-2">
                <div className="field">
                  <label>Preferred Mode</label>
                  <select defaultValue="In-person">
                    <option>In-person</option>
                    <option>Online</option>
                    <option>Phone Call</option>
                    <option>Not sure</option>
                  </select>
                </div>
                <div className="field">
                  <label>Preferred Time</label>
                  <input type="text" placeholder="Example: Friday after Asr" />
                </div>
              </div>
              <div className="field">
                <label>Message / Concern</label>
                <textarea placeholder="Briefly write your reason for consultation..." />
              </div>
              <div className="field checkbox">
                <input type="checkbox" required />
                <span>
                  I understand that my information will be used only for
                  consultation scheduling and follow-up.
                </span>
              </div>
              <button className="btn btn-gold" type="submit">
                Submit Consultation Request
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
            <h2 className="h2">Need faster support?</h2>
            <p>Message us on WhatsApp and our team will guide you.</p>
            <div className="cta-row">
              <a href="https://wa.me/8801XXXXXXXXX" className="btn btn-gold">
                Contact on WhatsApp <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

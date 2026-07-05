"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { RevealInit } from "@/components/Reveal";
import {
  IconKnowledge,
  IconGrad,
  IconBook,
  IconHands,
  IconMosque,
} from "@/components/Icons";

const IMPACT = [
  [IconKnowledge, "Free Classes", "Sponsor learning circles and Islamic education."],
  [IconGrad, "Students", "Support seekers of knowledge and learning materials."],
  [IconBook, "Publications", "Help publish authentic Islamic books and PDFs."],
  [IconHands, "Community", "Support outreach and community guidance."],
  [IconMosque, "Programs", "Help sustain Dawah events and services."],
] as const;

const AMOUNTS = ["৳500", "৳1000", "৳2500", "৳5000", "৳10000", "Other"];

export default function DonatePage() {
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
              <span className="eyebrow">Support the Mission</span>
              <h1>Keep Dawah Free. Support the Mission.</h1>
              <p>
                Your contribution helps us keep Islamic knowledge, Dawah
                programs, new-Muslim support, study circles, and community
                services free for everyone.
              </p>
              <div className="page-hero-cta">
                <a href="#donate" className="btn btn-gold">
                  Donate for Dawah <span className="arrow">→</span>
                </a>
                <a
                  href="https://wa.me/8801XXXXXXXXX"
                  className="btn btn-ghost-l"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
            <div className="info-card">
              <h3>Every donation supports beneficial work.</h3>
              <p>
                Free classes, community guidance, publications, student support,
                and sincere service for the Ummah.
              </p>
            </div>
          </div>
        </section>

        {/* IMPACT */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Your Support Helps</span>
              <h2 className="h2">Where your contribution makes an impact</h2>
            </div>
            <div className="grid-5">
              {IMPACT.map(([Icon, t, d], i) => (
                <div className="tile reveal" data-delay={i % 4 ? String(i % 4) : undefined} key={t as string}>
                  <div className="ico">
                    <Icon />
                  </div>
                  <h3 style={{ fontSize: "1.15rem" }}>{t as string}</h3>
                  <p>{d as string}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DONATE */}
        <section className="band band-alt" id="donate">
          <div className="wrap form-wrap">
            <div className="form-aside">
              <h2 className="h2">Donation Details</h2>
              <p>
                You may donate through bKash, Nagad, Rocket, or bank transfer.
                Replace the placeholder numbers below with your official NCB
                donation details.
              </p>
              <div className="bank-box">
                <h3>Payment Methods</h3>
                <p>
                  <strong>bKash:</strong> +880 1XXXXXXXXX
                </p>
                <p>
                  <strong>Nagad:</strong> +880 1XXXXXXXXX
                </p>
                <p>
                  <strong>Rocket:</strong> +880 1XXXXXXXXX
                </p>
                <p>
                  <strong>Bank:</strong> Account Name / Account Number
                </p>
              </div>
            </div>

            <form className="ncb-form" onSubmit={(e) => e.preventDefault()}>
              <h2 className="h2" style={{ marginBottom: 20 }}>
                Donate Now
              </h2>
              <div className="amounts">
                {AMOUNTS.map((a, i) => (
                  <label key={a}>
                    <input type="radio" name="amount" defaultChecked={i === 0} />
                    <span>{a}</span>
                  </label>
                ))}
              </div>
              <div className="field-2">
                <div className="field">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your full name" />
                </div>
                <div className="field">
                  <label>Phone / WhatsApp</label>
                  <input type="tel" placeholder="+880" />
                </div>
              </div>
              <div className="field-2">
                <div className="field">
                  <label>Email (optional)</label>
                  <input type="email" placeholder="example@email.com" />
                </div>
                <div className="field">
                  <label>Payment Method</label>
                  <select defaultValue="bKash">
                    <option>bKash</option>
                    <option>Nagad</option>
                    <option>Rocket</option>
                    <option>Bank Transfer</option>
                    <option>Cash Donation</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Donation Purpose</label>
                <select defaultValue="General Dawah Support">
                  <option>General Dawah Support</option>
                  <option>Free Classes</option>
                  <option>New Muslim Support</option>
                  <option>Publications</option>
                  <option>Student Support</option>
                  <option>Community Programs</option>
                </select>
              </div>
              <div className="field">
                <label>Transaction ID (optional)</label>
                <input
                  type="text"
                  placeholder="If already paid, enter transaction ID"
                />
              </div>
              <div className="field">
                <label>Message (optional)</label>
                <textarea placeholder="Write any note for NCB" />
              </div>
              <div className="form-note" style={{ marginBottom: 18 }}>
                Your information will be kept confidential and used only for
                donation confirmation and follow-up.
              </div>
              <button className="btn btn-gold" type="submit">
                Submit Donation Info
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
            <h2 className="h2">
              May Allah accept and multiply your contribution.
            </h2>
            <p>
              Every contribution directly supports free Islamic education, Dawah
              initiatives, publications, and community services.
            </p>
            <div className="cta-row">
              <a href="https://wa.me/8801XXXXXXXXX" className="btn btn-gold">
                Confirm via WhatsApp <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

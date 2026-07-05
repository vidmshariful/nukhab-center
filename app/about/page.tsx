"use client";

import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SvgDefs } from "@/components/SvgDefs";
import { RevealInit } from "@/components/Reveal";

export default function AboutPage() {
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
              <span className="eyebrow">About NCB</span>
              <h1>About Nukhab Center Bangladesh</h1>
              <p>
                Knowledge rooted in Revelation. Healing through the Sunnah.
                Service for the Ummah.
              </p>
              <div className="page-hero-cta">
                <a href="#mission" className="btn btn-gold">
                  Our Mission <span className="arrow">→</span>
                </a>
                <a href="#team" className="btn btn-ghost-l">
                  Meet Us
                </a>
              </div>
            </div>
            <div className="info-card">
              <h3>Knowledge · Faith · Service</h3>
              <p>
                NCB exists to bring authentic Islamic learning, responsible
                Ruqyah, character development, and beneficial publications under
                one trusted platform.
              </p>
            </div>
          </div>
        </section>

        {/* MEANING */}
        <section className="band band-paper" id="meaning">
          <div className="wrap meaning-grid">
            <div className="arabic-box reveal">
              <div className="arabic">نُخَب</div>
              <h3>Nukhab</h3>
              <p>The select. The striving.</p>
            </div>
            <div className="reveal" data-delay="1">
              <span className="eyebrow">The Meaning</span>
              <h2 className="h2" style={{ margin: ".4em 0 .5em" }}>
                The intention behind the name
              </h2>
              <p>
                Nukhab — نُخَب — refers to the chosen and the striving: those who
                seek refinement of the soul, sound knowledge, righteous
                character, and sincere service to their community.
              </p>
              <p className="muted">
                The name reflects our intention: to nurture people who learn,
                heal, develop, and serve with sincerity.
              </p>
            </div>
          </div>
        </section>

        {/* VISION & MISSION */}
        <section className="band band-alt" id="mission">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Vision &amp; Mission</span>
              <h2 className="h2">Where NCB is headed and why it exists</h2>
            </div>
            <div className="grid-2">
              <div className="card reveal">
                <h3>Our Vision</h3>
                <p className="muted">
                  To nurture a generation firmly connected to the Qur’an and
                  Sunnah, distinguished by sound knowledge, righteous character,
                  and sincere service.
                </p>
              </div>
              <div className="card reveal" data-delay="1">
                <h3>Our Mission</h3>
                <ul>
                  <li>Authentic Islamic education</li>
                  <li>Tarbiyah and character building</li>
                  <li>Sunnah-based Ruqyah and responsible care</li>
                  <li>Beneficial Islamic publications</li>
                  <li>Community service and guidance</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Our Philosophy</span>
              <h2 className="h2">Knowledge · Faith · Service</h2>
              <p className="lead muted">
                Explained through Tarbiyah and Tazkiyah.
              </p>
            </div>
            <div className="grid-3">
              <div className="tile reveal">
                <span className="tile-emoji">📖</span>
                <h3>Invite</h3>
                <p>
                  Da‘wah that calls hearts toward Allah with wisdom, sincerity,
                  and clarity.
                </p>
              </div>
              <div className="tile reveal" data-delay="1">
                <span className="tile-emoji">🌿</span>
                <h3>Heal</h3>
                <p>
                  Ruqyah, counselling, and responsible care grounded in Qur’an
                  and Sunnah.
                </p>
              </div>
              <div className="tile reveal" data-delay="2">
                <span className="tile-emoji">🎓</span>
                <h3>Develop</h3>
                <p>
                  Ta‘līm, Tarbiyah, Arabic, Aqīdah, and character development
                  programs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section className="band band-ink">
          <div className="wrap">
            <div className="sec-head center reveal" style={{ maxWidth: 900 }}>
              <span className="eyebrow">Our Story</span>
            </div>
            <p
              className="reveal"
              style={{
                maxWidth: 900,
                margin: "0 auto",
                textAlign: "center",
                fontSize: "1.2rem",
                color: "rgba(251,248,241,.85)",
              }}
            >
              Nukhab Center Bangladesh was founded to bring together authentic
              Islamic learning, Sunnah-based healing, personal growth, and
              beneficial books in one trusted place. We envisioned a center where
              individuals and families could seek knowledge, guidance, healing,
              and development without having to go to four different places.
            </p>
          </div>
        </section>

        {/* APPROACH */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Our Approach</span>
              <h2 className="h2">Grounded in Qur’an and Sunnah</h2>
              <p className="lead muted">
                Upon the understanding of the Salaf.
              </p>
            </div>
            <div className="grid-4">
              {[
                ["Qur’an", "Our foundation begins with the Book of Allah."],
                ["Sunnah", "Guidance is rooted in authentic Sunnah."],
                ["Salaf", "Understanding follows the righteous predecessors."],
                [
                  "Careful Guidance",
                  "Detailed, evidence-based care over blanket rulings.",
                ],
              ].map(([t, d], i) => (
                <div
                  key={t}
                  className="mini reveal"
                  data-delay={i > 0 ? String(i) : undefined}
                >
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="band band-alt" id="team">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Scholars &amp; Team</span>
              <h2 className="h2">The people behind NCB</h2>
              <p className="lead muted">
                Photos, credentials, and specialisations coming soon.
              </p>
            </div>
            <div className="grid-4">
              {[
                ["Scholar Name", "Specialisation: Aqīdah / Fiqh"],
                ["Teacher Name", "Specialisation: Arabic / Ta‘līm"],
                ["Practitioner Name", "Specialisation: Ruqyah / Care"],
                ["Team Member", "Operations / Student Support"],
              ].map(([n, s], i) => (
                <div
                  key={n}
                  className="mini reveal"
                  data-delay={i > 0 ? String(i) : undefined}
                >
                  <div className="photo">Photo</div>
                  <h3>{n}</h3>
                  <p>{s}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="band band-paper">
          <div className="wrap">
            <div className="sec-head center reveal">
              <span className="eyebrow">Our Values</span>
              <h2 className="h2">What guides every decision</h2>
            </div>
            <div className="grid-4">
              {[
                ["Sincerity", "Seeking the pleasure of Allah in every work."],
                [
                  "Authenticity",
                  "Staying grounded in evidence and sound scholarship.",
                ],
                ["Confidentiality", "Protecting people’s privacy and dignity."],
                ["Service", "Serving the Ummah with care and responsibility."],
              ].map(([n, d], i) => (
                <div
                  key={n}
                  className="mini reveal"
                  data-delay={i > 0 ? String(i) : undefined}
                >
                  <h3>{n}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="band band-ink">
          <div className="wrap closing reveal">
            <div className="divider">
              <span />
            </div>
            <h2 className="h2">
              Join the journey of Knowledge, Faith &amp; Service
            </h2>
            <p>
              Meet us, ask your questions, or book a consultation with Nukhab
              Center Bangladesh.
            </p>
            <div className="cta-row">
              <Link href="/consultation" className="btn btn-gold">
                Book a Consultation <span className="arrow">→</span>
              </Link>
              <a href="#team" className="btn btn-ghost-l">
                Meet Our Team
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

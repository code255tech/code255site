import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { Arrow, PrimaryBtn, SectionTitle } from "../components/ui";
import { getProduct } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "SKANI — your digital business experience, and 255 Virtual Tours — immersive 360° experiences. Digital products by Code255.",
};

const skani = getProduct("skani")!;
const tours = getProduct("255-virtual-tours")!;

/* ---- small icons ---- */
const I = {
  menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h0a2 2 0 0 0 2-2V2M5 11v11M11 2v20M11 8a4 4 0 0 0 4-4V2M19 2c-1.7 0-3 2-3 5s1 4 2 4v11" />
    </svg>
  ),
  wifi: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0" />
      <line x1="12" y1="20" x2="12.01" y2="20" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  map: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" />
    </svg>
  ),
  bag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
  cal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  vr: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 6h-17A2.5 2.5 0 0 0 1 8.5v7A2.5 2.5 0 0 0 3.5 18h4.2c.5 0 1-.3 1.2-.8l.9-1.9c.4-.9 1.6-.9 2 0l.9 1.9c.2.5.7.8 1.2.8h4.4A2.5 2.5 0 0 0 23 15.5v-7A2.5 2.5 0 0 0 20.5 6ZM7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm10 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" /></svg>
  ),
  ig: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><line x1="17.5" y1="6.5" x2="17.5" y2="6.5" /></svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20" /></svg>
  ),
  wa: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.3 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.2-.2-1.2-1.5-1.2-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2 .9.8 1.7 1 2 1.1.2.1.4.1.6-.1l.6-.8c.2-.2.3-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.1.1.6-.1 1.2Z" /></svg>
  ),
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumb title="Digital Products That Empower Organizations" current="Products" />

      <div className="mb-130">
        <div className="container">
          <div className="row justify-content-center text-center mb-70">
            <div className="col-lg-8">
              <SectionTitle
                eyebrow="Our Products"
                title="Simple. Practical. Impactful."
                text={<>Two flagship products that connect organizations with people in <span>simpler, smarter and more meaningful ways</span>.</>}
              />
            </div>
          </div>

          {/* SKANI */}
          <div className="row g-4 g-lg-5 align-items-center" id="skani">
            <div className="col-lg-6">
              <SectionTitle eyebrow="SKANI · Digital Business Experience" title="Your whole business, in one smart link." text={skani.description} />
              <ul className="c255-check-list">
                {skani.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="mt-4 d-flex flex-wrap align-items-center" style={{ gap: 14 }}>
                <PrimaryBtn href="/products/skani">Explore SKANI</PrimaryBtn>
                <a href={skani.liveUrl} target="_blank" rel="noopener noreferrer" className="primary-btn3 three transparent btn-hover">
                  {skani.liveLabel}
                  <Arrow />
                  <span></span>
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="c255-phone">
                <div className="c255-phone__head">
                  <div className="c255-phone__logo">S</div>
                  <div>
                    <h6>Your Business</h6>
                    <span>Powered by SKANI</span>
                  </div>
                  <div className="c255-phone__gear">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                  </div>
                </div>
                <span className="c255-phone__badge">Premium Profile</span>
                <h4 className="c255-phone__title">Welcome to <b>Your Business</b> ✨</h4>
                <p className="c255-phone__sub">Everything customers need is one scan away.</p>
                <div className="c255-phone__grid">
                  <div className="c255-phone__tile is-primary">{I.menu}<strong>Menu</strong><em>Explore</em></div>
                  <div className="c255-phone__tile is-light">{I.wifi}<strong>WiFi</strong><em>Instant Connect</em></div>
                  <div className="c255-phone__tile">{I.star}<strong>Reviews</strong><em>Top Rated</em></div>
                  <div className="c255-phone__tile">{I.map}<strong>Find Us</strong><em>Directions</em></div>
                </div>
                <div className="c255-phone__bar is-primary">
                  <div><strong>Order Now</strong><span>Build your order in seconds</span></div>
                  <div className="c255-phone__dot">{I.bag}</div>
                </div>
                <div className="c255-phone__bar">
                  <div><strong>Book a Table</strong><span>Reserve your spot</span></div>
                  <div className="c255-phone__dot">{I.cal}</div>
                </div>
                <p className="c255-phone__foot">Powered by skani.space</p>
              </div>
            </div>
          </div>

          {/* How SKANI works */}
          <div className="row justify-content-center text-center mb-60 mt-130">
            <div className="col-lg-7">
              <SectionTitle eyebrow="How It Works" title="One Scan Away." />
            </div>
          </div>
          <div className="row g-4">
            {[
              { n: "01", t: "Scan or Tap", d: "Customers scan a QR code or open a direct link — no app to download." },
              { n: "02", t: "Explore", d: "They instantly access services, menus, media, hours, location and more." },
              { n: "03", t: "Take Action", d: "Call, WhatsApp, get directions, book or enquire — all in one place." },
            ].map((s) => (
              <div key={s.n} className="col-lg-4">
                <div className="c255-feature">
                  <div className="c255-ic">{s.n}</div>
                  <h4>{s.t}</h4>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 255 Virtual Tours */}
          <div className="row g-4 g-lg-5 align-items-center flex-row-reverse mt-130" id="virtual-tours">
            <div className="col-lg-5">
              <SectionTitle eyebrow="255 Virtual Tours · Immersive Experiences" title="Let people walk your space, from anywhere." text={tours.description} />
              <ul className="c255-check-list">
                {tours.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="mt-4 d-flex flex-wrap align-items-center" style={{ gap: 14 }}>
                <PrimaryBtn href="/products/255-virtual-tours">Explore Virtual Tours</PrimaryBtn>
                <a href={tours.liveUrl} target="_blank" rel="noopener noreferrer" className="primary-btn3 three transparent btn-hover">
                  {tours.liveLabel}
                  <Arrow />
                  <span></span>
                </a>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="c255-tour">
                <div className="c255-tour__bar">
                  <span className="vr">{I.vr}</span>
                  <h6>360° Virtual Tour</h6>
                  <div className="ctrls"><span>INFO</span><span>⤢</span></div>
                </div>
                <div className="c255-tour__scene" style={{ backgroundImage: "url(/assets/img/innerpages/about-page-gallery-img2.jpg)" }}></div>
                <div className="c255-tour__social">
                  <a href={tours.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">{I.ig}</a>
                  <a href={tours.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Website">{I.globe}</a>
                  <a href={tours.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">{I.wa}</a>
                </div>
                <div className="c255-tour__hotspot" style={{ left: "34%", top: "62%" }}></div>
                <div className="c255-tour__hotspot" style={{ left: "66%", top: "58%" }}></div>
                <div className="c255-tour__thumbs">
                  {[2, 1, 3, 4].map((n, i) => (
                    <span
                      key={n}
                      className={i === 0 ? "is-active" : ""}
                      style={{ backgroundImage: `url(/assets/img/innerpages/about-page-gallery-img${n}.jpg)` }}
                    ></span>
                  ))}
                </div>
                <span className="c255-tour__powered">Powered by 255virtualtours</span>
              </div>
            </div>
          </div>

          {/* Who benefits */}
          <div className="row justify-content-center text-center mb-60 mt-130">
            <div className="col-lg-7">
              <SectionTitle eyebrow="Who Benefits" title="Perfect For Spaces Worth Seeing." />
            </div>
          </div>
          <div className="row g-4">
            {[
              { icon: "🏨", t: "Hospitality", d: "Showcase rooms, facilities and surroundings to build booking confidence." },
              { icon: "🎓", t: "Education", d: "Let parents and students explore campuses and facilities remotely." },
              { icon: "🏡", t: "Real Estate", d: "Offer virtual property viewing for faster, more confident decisions." },
              { icon: "🍽️", t: "Restaurants & Venues", d: "Bring dining spaces, event areas and atmosphere to life online." },
            ].map((x) => (
              <div key={x.t} className="col-lg-3 col-md-6">
                <div className="c255-feature">
                  <div className="c255-ic" style={{ background: "transparent", fontSize: 30 }}>{x.icon}</div>
                  <h4 style={{ fontSize: 19 }}>{x.t}</h4>
                  <p>{x.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* One ecosystem — deep purple band */}
      <div className="mb-130">
        <div className="container">
          <div className="c255-eco">
            <div className="row justify-content-center text-center mb-60">
              <div className="col-lg-8">
                <SectionTitle
                  eyebrow="One Digital Ecosystem"
                  title="Two products, one mission."
                  text={<>Whether it&rsquo;s a smart business profile or an immersive tour, both bring the <span style={{ color: "var(--c255-lilac)" }}>physical and digital worlds together</span>.</>}
                  variant=""
                />
              </div>
            </div>
            <div className="row g-4 justify-content-center">
              {[skani, tours].map((p) => (
                <div key={p.slug} className="col-lg-6">
                  <div className="c255-eco-card">
                    <span className="eyebrow">{p.eyebrow}</span>
                    <h3>{p.name}</h3>
                    <p>{p.intro}</p>
                    <a href={`/products/${p.slug}`} className="primary-btn3 two btn-hover">
                      Explore {p.name}
                      <Arrow />
                      <span></span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mb-130">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <div className="contact-btn-area two">
                <h6>Want SKANI or a virtual tour for your organization?</h6>
                <PrimaryBtn href="/contact" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-text */}
      <div className="home3-scroll-text-area">
        {[0, 1].map((g) => (
          <div key={g} className="scroll-text" aria-hidden={g === 1 ? true : undefined}>
            {["Simplify", "Transform", "Innovate"].map((word) => (
              <a href="/contact" key={`${g}-${word}`}>
                {word}
                <svg width="50" height="50" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" style={{ margin: "0 30px" }}>
                  <path
                    d="M24.1624 12.3939L25 13.6783L25.8376 12.3939L31.633 3.50696L31.3462 14.3464L31.307 15.8289L32.6961 15.3096L42.4498 11.6632L36.083 20.3473L35.2536 21.4786L36.5936 21.8938L46.6206 25L36.5936 28.1062L35.2536 28.5214L36.083 29.6527L42.4498 38.3368L32.6961 34.6904L31.307 34.1711L31.3462 35.6536L31.633 46.493L25.8376 37.6061L25 36.3217L24.1624 37.6061L18.367 46.493L18.6538 35.6536L18.693 34.1703L17.3035 34.6906L7.56551 38.3368L13.9176 29.6518L14.7448 28.5208L13.4064 28.1062L3.37938 25L13.4064 21.8938L14.7448 21.4791L13.9176 20.3482L7.56551 11.6632L17.3035 15.3094L18.693 15.8297L18.6538 14.3464L18.367 3.50697L24.1624 12.3939Z"
                    strokeWidth="2"
                  />
                </svg>
              </a>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

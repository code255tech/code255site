import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { founder, industries, projects, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Code255 brings together strategy, design, engineering, AI and growth into one multidisciplinary team.",
};

const BtnArrow = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const counters = [
  { n: services.length, suffix: "+", label: "Digital Services", variant: "" },
  { n: industries.length, suffix: "+", label: "Industries Served", variant: "two" },
  { n: projects.length, suffix: "+", label: "Projects Delivered", variant: "three" },
  { n: 100, suffix: "%", label: "Client Commitment", variant: "four" },
];

const drivers = [
  { t: "Innovation", d: "We stay at the forefront of digital trends and technologies — constantly pushing boundaries to deliver fresh, cutting-edge solutions that help our clients stand out." },
  { t: "Client-Centered Approach", d: "We start with your business — understanding your goals, challenges and customers — so every solution is built around real needs, not just technology." },
  { t: "Collaboration", d: "We work as an extension of your team, combining strategy, design and engineering to solve the whole problem together." },
  { t: "Continuous Improvement", d: "Technology never stops evolving, and neither do we. We keep learning, refining and improving everything we build." },
];

const teamMembers = [
  { name: founder.name, role: "Founder & CEO", img: "/assets/img/home4/team-img1.png" },
  { name: "Engineering & AI", role: "Software, cloud & automation", img: "/assets/img/home4/team-img2.png" },
  { name: "Design & Experience", role: "UI/UX, brand & creative", img: "/assets/img/home4/team-img3.png" },
  { name: "Growth & Strategy", role: "Consulting, marketing & growth", img: "/assets/img/home4/team-img4.png" },
];

export default function TeamPage() {
  return (
    <>
      <Breadcrumb title="Meet the Team Driving Digital Innovation" current="Our Team" />

      {/* Banner + counters */}
      <div className="team-page-banner-section mb-130">
        <div className="container">
          <div className="team-page-banner-img">
            <img src="/assets/img/innerpages/team-page-banner-img.jpg" alt="The Code255 team" />
          </div>
          <div className="team-page-counter-area">
            <div className="row g-4">
              {counters.map((c) => (
                <div className="col-lg-3 col-sm-6" key={c.label}>
                  <div className={`single-counter ${c.variant}`}>
                    <div className="number">
                      <h2>{c.n}</h2>
                      <span>{c.suffix}</span>
                    </div>
                    <span>{c.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team Philosophy */}
      <div className="team-page-content-banner">
        <div className="container">
          <div className="banner-wrapper">
            <div className="row gy-4 justify-content-between">
              <div className="col-xl-3 col-lg-4 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
                <h2>Team Philosophy.</h2>
              </div>
              <div className="col-xl-5 col-lg-6 wow animate fadeInRight" data-wow-delay="200ms" data-wow-duration="1500ms">
                <div className="banner-content">
                  <span>&ldquo; We believe in bespoke strategies, designed specifically for your business needs.&rdquo;</span>
                  <p>
                    We are a close-knit team of digital enthusiasts with a passion for helping organizations succeed.
                    Every member plays a unique role — bringing fresh ideas, innovative strategies and exceptional
                    results to the clients we partner with.
                  </p>
                  <a href="/contact" className="primary-btn3 three btn-hover">
                    Join Our Team
                    <BtnArrow />
                    <span></span>
                  </a>
                </div>
              </div>
            </div>
            <svg className="vector" width="464" height="232" viewBox="0 0 464 232" xmlns="http://www.w3.org/2000/svg">
              <path d="M116 0.5C179.789 0.5 231.5 52.2113 231.5 116C231.5 179.789 179.789 231.5 116 231.5C52.2113 231.5 0.5 179.789 0.5 116C0.5 52.2113 52.2113 0.5 116 0.5ZM232.5 231.499V116V0.501059C296.059 0.770439 347.5 52.3781 347.5 116C347.5 179.622 296.059 231.23 232.5 231.499ZM348.5 0.501059C412.059 0.770439 463.5 52.3781 463.5 116C463.5 179.622 412.059 231.23 348.5 231.499V116V0.501059Z" />
            </svg>
          </div>
        </div>
      </div>

      <span className="team-page-line-break"></span>

      {/* What Drives Us */}
      <div className="team-page-content-banner mb-130">
        <div className="container">
          <div className="row gy-5 justify-content-between">
            <div className="col-xl-3 col-lg-4 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
              <h2>What <br /> Drives Us.</h2>
            </div>
            <div className="col-xl-5 col-lg-6 wow animate fadeInRight" data-wow-delay="200ms" data-wow-duration="1500ms">
              <div className="banner-content">
                <div className="accordion" id="accordionExample">
                  {drivers.map((d, i) => {
                    const first = i === 0;
                    return (
                      <div className="accordion-item" key={d.t}>
                        <h2 className="accordion-header" id={`heading${i}`}>
                          <button
                            className={`accordion-button${first ? "" : " collapsed"}`}
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapse${i}`}
                            aria-expanded={first ? "true" : "false"}
                            aria-controls={`collapse${i}`}
                          >
                            {d.t}
                          </button>
                        </h2>
                        <div
                          id={`collapse${i}`}
                          className={`accordion-collapse collapse${first ? " show" : ""}`}
                          aria-labelledby={`heading${i}`}
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">{d.d}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Team */}
      <div className="team-card-section mb-130">
        <div className="container">
          <div className="row mb-60">
            <div className="col-lg-12">
              <div className="section-title three text-lg-start text-center">
                <h2>Our Team</h2>
              </div>
            </div>
          </div>
          <div className="row gy-5 justify-content-center">
            {teamMembers.map((m, i) => (
              <div
                className="col-xl-3 col-lg-4 col-sm-6 wow animate fadeInDown"
                data-wow-delay={`${200 * (i + 1)}ms`}
                data-wow-duration="1500ms"
                key={m.name}
              >
                <div className="team-card two">
                  <div className="team-img">
                    <img src={m.img} alt={m.name} />
                  </div>
                  <div className="team-content">
                    <h5>{m.name}</h5>
                    <span>{m.role}</span>
                    <svg className="divider" height="6" viewBox="0 0 312 6" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 2.5L0 0.113249V5.88675L5 3.5V2.5ZM307 3.5L312 5.88675V0.113249L307 2.5V3.5ZM4.5 3.5H307.5V2.5H4.5V3.5Z" />
                    </svg>
                    <ul className="social-list">
                      <li>
                        <a href={site.instagram} className="social-area">
                          <div className="icon"><i className="bx bxl-instagram-alt"></i></div>
                          <div className="content"><span>Instagram</span></div>
                        </a>
                      </li>
                      <li>
                        <a href={site.whatsapp} className="social-area">
                          <div className="icon"><i className="bx bxl-whatsapp"></i></div>
                          <div className="content"><span>WhatsApp</span></div>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Candid Frame — gallery */}
      <div className="team-page-gallery-section mb-130">
        <div className="container">
          <div className="row g-2">
            <div className="col-lg-3 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
              <div className="section-title three white">
                <h2>Candid Frame</h2>
                <p>&ldquo; We believe in bespoke strategies, designed specifically for your business needs.&rdquo;</p>
              </div>
            </div>
            <div className="col-lg-5 col-md-6 d-flex align-items-md-end">
              <div className="row g-2">
                <div className="col-md-12 col-sm-6 d-flex justify-content-md-end">
                  <img src="/assets/img/innerpages/team-page-gallery-img1.jpg" alt="" />
                </div>
                <div className="col-md-12 col-sm-6 d-flex justify-content-md-end">
                  <img src="/assets/img/innerpages/team-page-gallery-img2.jpg" alt="" />
                </div>
                <div className="col-md-12 col-sm-6 d-flex align-items-center justify-content-md-end gap-5">
                  <svg width="80" height="60" viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
                    <path d="M80 0.90918V59.091H0L80 0.90918Z" />
                    <path d="M54.5454 8.18164L9.09082 40.9089V8.18164H54.5454Z" />
                  </svg>
                  <img src="/assets/img/innerpages/team-page-gallery-img3.jpg" alt="" />
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="row g-2">
                <div className="col-md-12 col-sm-6 d-flex align-items-md-end gap-2">
                  <img src="/assets/img/innerpages/team-page-gallery-img4.jpg" alt="" />
                  <img className="d-md-block d-none" src="/assets/img/innerpages/team-page-gallery-img5.jpg" alt="" />
                </div>
                <div className="col-md-12 col-sm-6">
                  <img src="/assets/img/innerpages/team-page-gallery-img6.jpg" alt="" />
                </div>
                <div className="col-lg-12">
                  <div className="content">
                    <h6>&ldquo; Candid, creative time keeps our whole team energized — so let&rsquo;s cheer up every moment together. &rdquo;</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img src="/assets/img/innerpages/team-page-gallery-section-bg.png" alt="" className="shape" />
      </div>

      {/* Join Our Team CTA */}
      <div className="team-join-section mb-130">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-lg-7 col-md-10">
              <div className="team-join-wrap">
                <div className="section-title three text-center wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
                  <h2>Join Our Team!</h2>
                  <p>We&rsquo;re always on the lookout for passionate, creative and talented people to help us build what&rsquo;s next.</p>
                </div>
                <svg width="6" height="170" viewBox="0 0 6 170" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.5 5L5.88675 0H0.113249L2.5 5H3.5ZM3 170L5.88675 165H0.113249L3 170ZM2.5 4.5V165.5H3.5V4.5H2.5Z" />
                  <path d="M3 90V115" stroke="url(#joinLineGradient)" strokeWidth="2" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="joinLineGradient" x1="3" y1="110" x2="3" y2="90.5" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#6c2bd9" />
                      <stop offset="1" stopColor="#EEEEEE" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="btn-area wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                  <a href="/contact" className="primary-btn3 three btn-hover">
                    Join Our Team
                    <BtnArrow />
                    <span></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact scroll-text */}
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

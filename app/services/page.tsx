import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { industries, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Digital transformation consulting, custom software, web & mobile apps, AI solutions, automation, branding, UI/UX, digital marketing and cloud integration.",
};

const CheckList = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.65353 11.6968L7.56353 14.463C8.74893 12.7506 14.0179 4.386 17.0475 0.5C13.9099 6.4268 11.1823 12.6098 8.72913 18.823C8.37712 19.7142 7.12192 19.7294 6.75232 18.8454C5.58372 16.0514 4.32732 13.2748 2.95312 10.577C3.94112 10.3794 4.99472 10.7088 5.65332 11.6968H5.65353Z"
    />
  </svg>
);

const BtnArrow = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb title="Challenges Which We Tackle" current="Services" />

      {/* Service Page Banner */}
      <div className="service-page-banner-section mb-130">
        <div className="container">
          <div className="banner-img-wrap">
            <div className="banner-img">
              <img src="/assets/img/innerpages/service-page-banner-img.jpg" alt="Code255 team at work" />
            </div>
            <div className="counter-wrap">
              <div className="counter-area">
                <div className="counter-content">
                  <div className="number">
                    <h2>{services.length}</h2>
                    <span>+</span>
                  </div>
                  <p>
                    Core <br /> Services
                  </p>
                </div>
              </div>
              <div className="counter-area two">
                <div className="counter-content">
                  <div className="number">
                    <h2>{industries.length}</h2>
                    <span>+</span>
                  </div>
                  <p>
                    Industries <br /> Served
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="banner-content-wrap">
            <div className="row gy-4 justify-content-between">
              <div className="col-xl-4 col-lg-5">
                <div className="banner-title">
                  <h2>Results-Driven Digital Solutions</h2>
                  <p>&ldquo; We build bespoke strategies, designed specifically for your business needs.&rdquo;</p>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6">
                <div className="banner-content">
                  <p>
                    Our work spans <span>strategy</span>, <span>design</span> and <span>technology</span> — so we can
                    solve the whole problem, not just one slice of it. From startups to established organizations, we
                    tailor solutions to fit your goals, <span>whatever your industry or size.</span>
                  </p>
                  <p>
                    We work closely with every client to understand their challenges and opportunities, then combine the
                    right technology with creative thinking to deliver measurable results — helping businesses not just
                    keep up, but get ahead.
                  </p>
                  <a href="/contact" className="primary-btn3 three btn-hover">
                    Start The Journey
                    <BtnArrow />
                    <span></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* A Multidisciplinary Approach — sticky-stacking service cards */}
      <div className="home5-service-section c255-solutions mb-130">
        <div className="container">
          <div className="row g-4 justify-content-between align-items-lg-end mb-60 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-xl-7 col-lg-8">
              <div className="section-title four">
                <h2>A Multidisciplinary Approach.</h2>
                <p style={{ marginTop: 16 }}>
                  Successful transformation happens when technology, design, business strategy and customer experience{" "}
                  <span>work together</span>.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 d-flex justify-content-lg-end">
              <a href="/contact" className="view-btn">
                Let&rsquo;s Talk
                <BtnArrow />
              </a>
            </div>
          </div>
          <div className="service-wrapper">
            {services.map((s, i) => (
              <div
                key={s.slug}
                className={`single-service${i < services.length - 1 ? " mb-40" : ""} wow animate fadeInDown`}
                data-wow-delay="200ms"
                data-wow-duration="1500ms"
              >
                <div className="row align-items-center justify-content-between">
                  <div className="col-xl-6 col-lg-6">
                    <div className="service-content">
                      <h2>{s.title}</h2>
                      <ul>
                        {s.items.map((it) => (
                          <li key={it}>
                            <CheckList />
                            {it}
                          </li>
                        ))}
                      </ul>
                      <a className="primary-btn5 white-bg" href={`/services/${s.slug}`}>
                        View Details
                        <BtnArrow />
                      </a>
                    </div>
                  </div>
                  <div className="col-xl-6 col-lg-6 d-lg-block d-none">
                    <div className="service-img">
                      <img src={`/assets/img/home5/service-img${(i % 4) + 1}.jpg`} alt={s.title} />
                    </div>
                  </div>
                </div>
                <svg className="vector" width="750" height="421" viewBox="0 0 750 421" xmlns="http://www.w3.org/2000/svg">
                  <g>
                    <path d="M0 -10C18.5 -8.5 44.5 5.5 58 32C75.482 66.3166 76.5 192 220.5 262C360.839 330.22 673 255.5 760 421" />
                    <path d="M35 -26C53.5 -24.5 79.5 -10.5 93 16C110.482 50.3166 111.5 176 255.5 246C395.839 314.22 708 239.5 795 405" />
                    <path d="M70 -42C88.5 -40.5 114.5 -26.5 128 0C145.482 34.3166 146.5 160 290.5 230C430.839 298.22 743 223.5 830 389" />
                    <path d="M105 -58C123.5 -56.5 149.5 -42.5 163 -16C180.482 18.3166 181.5 144 325.5 214C465.839 282.22 778 207.5 865 373" />
                    <path d="M140 -74C158.5 -72.5 184.5 -58.5 198 -32C215.482 2.31659 216.5 128 360.5 198C500.839 266.22 813 191.5 900 357" />
                  </g>
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about working with Code255 on your digital transformation.",
};

const BtnArrow = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const faqs = [
  {
    q: "What does a Digital Transformation Partner actually do?",
    a: "We look beyond individual products. We start by understanding your business, customers and challenges, then combine strategy, software, AI, automation, design and marketing to create connected digital solutions that deliver real results.",
  },
  {
    q: "Do you only build websites?",
    a: "No. Websites are one of many things we do. We also build custom software, web and mobile applications, AI solutions, automation, branding, and our own products like SKANI and 255 Virtual Tours.",
  },
  {
    q: "How does a project usually start?",
    a: "Every project begins with understanding. We learn about your goals, challenges and customers, then design a roadmap with the right combination of technology and strategy before any build begins.",
  },
  {
    q: "Do you work with organizations outside Tanzania?",
    a: "Yes. We're based in Dar es Salaam and serve clients across Africa and beyond — our work includes projects in Tanzania and the United States.",
  },
  {
    q: "What industries do you work with?",
    a: "We work across education, healthcare, hospitality, restaurants, real estate, retail, construction, government, and startups & SMEs — adapting each solution to the sector's specific needs.",
  },
  {
    q: "What happens after a project launches?",
    a: "Our relationship doesn't end at delivery. We provide ongoing support, security updates, performance improvements and new features so your solution keeps evolving with your organization.",
  },
];

export default function FaqPage() {
  return (
    <>
      <Breadcrumb title="Frequently Asked Questions" current="FAQ" />

      {/* Faq Page Banner */}
      <div className="industries-page-banner two mb-130">
        <div className="container">
          <div className="banner-content-wrap">
            <div className="row gy-4 justify-content-between">
              <div className="col-xl-4 col-lg-5">
                <div className="banner-title">
                  <h2>Don&rsquo;t Hesitate Enquiry.</h2>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="banner-content">
                  <p>
                    <span>We believe in transparency and clear communication.</span> Below you&rsquo;ll find answers to
                    the questions we hear most often from the organizations we work with.
                  </p>
                  <p>
                    If your question isn&rsquo;t covered here, reach out to us directly at{" "}
                    <a href={`mailto:${site.email}`}>{site.email}</a> and we&rsquo;ll be glad to help.
                  </p>
                  <a href="/contact" className="primary-btn3 three btn-hover">
                    Enquiry Now
                    <BtnArrow />
                    <span></span>
                  </a>
                </div>
              </div>
            </div>
            <svg className="vector" width="1008" height="210" viewBox="0 0 1008 210" xmlns="http://www.w3.org/2000/svg">
              <path d="M-1 192C84 178.833 282.2 122.2 391 1C471.5 85 704.4 221.8 1008 221" />
              <path d="M0 242C85 228.833 282.2 172.2 391 51C471.5 135 704.4 270.8 1008 270" />
              <path d="M0 292C85 278.833 282.2 222.2 391 101C471.5 185 704.4 320.8 1008 320" />
            </svg>
          </div>
        </div>
      </div>

      {/* Faq Page */}
      <div className="faq-page mb-130">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xxl-6 col-xl-7 col-lg-8">
              <div className="section-title three text-center mb-60">
                <h2>Ask &amp; Questions</h2>
              </div>
              <div className="faq-wrap two">
                <div className="accordion accordion-flush" id="accordionFlushExample">
                  {faqs.map((f, i) => {
                    const first = i === 0;
                    return (
                      <div
                        className="accordion-item wow animate fadeInDown"
                        data-wow-delay={`${200 * (i + 1)}ms`}
                        data-wow-duration="1500ms"
                        key={f.q}
                      >
                        <h5 className="accordion-header" id={`flush-heading${i}`}>
                          <button
                            className={`accordion-button${first ? "" : " collapsed"}`}
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#flush-collapse${i}`}
                            aria-expanded={first ? "true" : "false"}
                            aria-controls={`flush-collapse${i}`}
                          >
                            {f.q}
                          </button>
                        </h5>
                        <div
                          id={`flush-collapse${i}`}
                          className={`accordion-collapse collapse${first ? " show" : ""}`}
                          aria-labelledby={`flush-heading${i}`}
                          data-bs-parent="#accordionFlushExample"
                        >
                          <div className="accordion-body">{f.a}</div>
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
    </>
  );
}

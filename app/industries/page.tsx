import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { Arrow, PrimaryBtn, SectionTitle } from "../components/ui";
import { industries } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Code255 serves education, healthcare, hospitality, restaurants, real estate, retail, construction, government, startups and SMEs.",
};

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumb title="Transforming Organizations Across Sectors" current="Industries" />

      <div className="mb-130">
        <div className="container">
          <div className="row justify-content-center text-center mb-60">
            <div className="col-lg-8">
              <SectionTitle
                eyebrow="Industries We Serve"
                title="One Vision. Different Solutions."
                text={<>We combine industry understanding with technology expertise to create solutions aligned with the <span>specific needs of each sector</span>.</>}
              />
            </div>
          </div>
          <div className="row g-4">
            {industries.map((ind) => (
              <div key={ind.slug} className="col-lg-4 col-md-6">
                <div className="c255-feature" style={{ display: "flex", flexDirection: "column" }}>
                  <div className="c255-ic" style={{ background: "transparent", fontSize: 34 }}>{ind.icon}</div>
                  <h4>{ind.name}</h4>
                  <p>{ind.short}</p>
                  <ul className="c255-check-list">
                    {ind.solutions.slice(0, 4).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "auto", paddingTop: 18 }}>
                    <a href={`/industries/${ind.slug}`} className="primary-btn3 three transparent btn-hover">
                      View Details
                      <Arrow />
                      <span></span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="row justify-content-center mt-5">
            <div className="col-xl-8 col-lg-10">
              <div className="contact-btn-area two">
                <h6>Every industry is different. Let&rsquo;s talk about yours.</h6>
                <PrimaryBtn href="/contact" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

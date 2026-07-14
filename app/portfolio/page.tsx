import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Selected work by Code255 — real websites and digital solutions across travel, education, automotive, marketing and local services.",
};

const BtnArrow = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumb title="Our Work" current="Portfolio" />

      {/* Portfolio Creative Grid */}
      <div className="portfolio-page mb-130">
        <div className="container">
          <div className="row gy-5 justify-content-between mb-70">
            {projects.map((p, i) => (
              <div
                key={p.slug}
                className={`${i % 2 === 0 ? "col-lg-6" : "col-lg-5"} col-md-6 wow animate fadeInDown`}
                data-wow-delay={`${200 * (i + 1)}ms`}
                data-wow-duration="1500ms"
              >
                <div className="portfolio-card two magnetic-item">
                  <div className="portfolio-img-wrap">
                    <div className="portfolio-img">
                      {p.image ? (
                        <img src={p.image} alt={`${p.name} by Code255`} />
                      ) : (
                        <div className="c255-visual" style={{ borderRadius: 0, aspectRatio: "16 / 11" }}>
                          <span>{p.name}</span>
                        </div>
                      )}
                    </div>
                    <div className="details-btn-wrap">
                      <div className="icon">
                        <i className="bi bi-plus"></i>
                      </div>
                      <a href={`/projects/${p.slug}`} className="details-btn">
                        View Details
                        <BtnArrow />
                      </a>
                    </div>
                  </div>
                  <div className="portfolio-content">
                    <h3>
                      <a href={`/projects/${p.slug}`}>{p.name}</a>
                    </h3>
                    <p>{p.description}</p>
                    <a href="/portfolio" className="tag">
                      {p.category}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

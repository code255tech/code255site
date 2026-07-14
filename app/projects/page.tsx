import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { Arrow, PrimaryBtn, SectionTitle } from "../components/ui";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work by Code255 — real websites and digital solutions across travel, education, automotive, marketing and local services.",
};

const framework = [
  { k: "The Challenge", d: "Understanding existing problems — manual processes, limited engagement, inefficient workflows or poor digital presence." },
  { k: "The Solution", d: "Designing and implementing the right combination of technology and strategy — platforms, automation, custom software and better experiences." },
  { k: "The Impact", d: "Measurable improvements — increased efficiency, better experiences, improved accessibility and stronger brand presence." },
];

export default function ProjectsPage() {
  return (
    <>
      <Breadcrumb title="Turning Ideas Into Real Digital Experiences" current="Projects" />

      <div className="home3-portfolio-section mb-130">
        <div className="container">
          <div className="row justify-content-center text-center mb-60">
            <div className="col-lg-8">
              <SectionTitle
                variant="three white"
                eyebrow="Selected Projects & Solutions"
                title="Recent Work."
                text={<>Real websites and digital solutions we&rsquo;ve delivered for organizations across <span>Africa and beyond</span>.</>}
              />
            </div>
          </div>
          <div className="row gy-5 justify-content-center">
            {projects.map((p) => (
              <div key={p.name} className="col-lg-6 col-md-6">
                <div className="portfolio-card magnetic-item">
                  <div className="portfolio-img-wrap">
                    <div className="portfolio-img">
                      {p.image ? (
                        <img src={p.image} alt={`${p.name} website by Code255`} />
                      ) : (
                        <div className="c255-visual" style={{ borderRadius: 0, aspectRatio: "16 / 10" }}>
                          <span>{p.name}</span>
                        </div>
                      )}
                    </div>
                    <div className="details-btn-wrap">
                      <div className="icon">
                        <i className="bi bi-plus"></i>
                      </div>
                      <a href={`/projects/${p.slug}`} className="details-btn">
                        View Case Study
                        <Arrow />
                      </a>
                    </div>
                  </div>
                  <div className="portfolio-content">
                    <h3>
                      <a href={`/projects/${p.slug}`}>{p.name}</a>
                    </h3>
                    <p>{p.description}</p>
                    <div className="c255-tags">
                      {p.tags.map((t) => (
                        <span className="tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case study framework */}
      <div className="mb-130">
        <div className="container">
          <div className="row justify-content-center text-center mb-60">
            <div className="col-lg-7">
              <SectionTitle eyebrow="How We Work" title="Problems. Solutions. Impact." />
            </div>
          </div>
          <div className="row g-4">
            {framework.map((f, i) => (
              <div key={f.k} className="col-lg-4">
                <div className="c255-feature">
                  <div className="c255-ic">{`0${i + 1}`}</div>
                  <h4>{f.k}</h4>
                  <p>{f.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="row justify-content-center mt-5">
            <div className="col-xl-8 col-lg-10">
              <div className="contact-btn-area two">
                <h6>Have a project in mind? Let&rsquo;s build it together.</h6>
                <PrimaryBtn href="/contact" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

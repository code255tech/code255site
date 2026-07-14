import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { articles } from "@/lib/site";

export const metadata: Metadata = {
  title: "News & Insights",
  description:
    "Ideas and case studies from Code255 on digital transformation, SKANI, 255 Virtual Tours, technology and growth.",
};

const ReadMore = () => (
  <>
    <span className="icon">
      <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
    <span className="content">Read More</span>
    <span className="icon two">
      <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  </>
);

export default function InsightsPage() {
  return (
    <>
      <Breadcrumb title="News & Insights" current="Resources" />

      <div className="news-insight-page mb-130">
        <div className="container">
          <div className="row justify-content-center mb-70">
            <div className="col-lg-10">
              {articles.map((a, i) => (
                <div
                  key={a.slug}
                  className={`blog-card2 three${i < articles.length - 1 ? " mb-60" : ""} wow animate fadeInDown`}
                  data-wow-delay={`${200 * (i + 1)}ms`}
                  data-wow-duration="1500ms"
                >
                  <a href={`/insights/${a.slug}`} className="blog-img">
                    <img src={a.image} alt={a.title} />
                  </a>
                  <div className="blog-content-wrap">
                    <ul className="blog-meta">
                      <li><a href="/insights">{a.category}</a></li>
                      <li>
                        <svg width="30" height="6" viewBox="0 0 30 6" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 2.5L0 0.113249V5.88675L5 3.5V2.5ZM25 3.5L30 5.88675V0.113249L25 2.5V3.5ZM4.5 3.5H25.5V2.5H4.5V3.5Z" />
                        </svg>
                      </li>
                      <li className="blog-date"><a href={`/insights/${a.slug}`}>{a.date}</a></li>
                    </ul>
                    <h3>
                      <a href={`/insights/${a.slug}`}>{a.title}</a>
                    </h3>
                    <p style={{ marginBottom: 22 }}>{a.excerpt}</p>
                    <a href={`/insights/${a.slug}`} className="primary-btn4 transparent">
                      <ReadMore />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <div className="contact-btn-area two">
                <h6>Want a digital experience like these for your organization?</h6>
                <a href="/contact" className="primary-btn3 two btn-hover">
                  Start The Journey
                  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <span></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

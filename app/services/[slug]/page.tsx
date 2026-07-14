import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "../../components/Breadcrumb";
import { getService, services, serviceWhyChoose } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return { title: service.title, description: service.short };
}

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.5236 9.35783L6.0516 11.5708C6.99992 10.2009 11.2151 3.50919 13.6388 0.400391C11.1287 5.14183 8.94664 10.0882 6.98408 15.0588C6.70248 15.7717 5.69832 15.7839 5.40264 15.0767C4.46776 12.8415 3.46264 10.6202 2.36328 8.46199C3.15368 8.30391 3.99656 8.56743 4.52344 9.35783H4.5236Z"
    />
  </svg>
);

const singleServiceVariant = ["two", "", "three", "", "", "four", ""];

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === slug);
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];

  return (
    <>
      <Breadcrumb title={service.title} current="Services" />

      {/* Service Details Page */}
      <div className="service-details-page mb-130">
        <div className="container">
          <div className="details-content-wrap mb-130">
            {/* Image slider */}
            <div className="post-thumb mb-70">
              <div className="swiper service-details-post-slider">
                <div className="swiper-wrapper">
                  {["service-details-thumb-img1", "service-details-thumb-img2", "service-details-thumb-img3"].map((img) => (
                    <div className="swiper-slide" key={img}>
                      <img src={`/assets/img/innerpages/${img}.jpg`} alt={service.title} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="slider-btn-grp">
                <div className="slider-btn post-slider-prev">
                  <svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                    <g>
                      <path d="M11.002 13.0005C10.002 10.5005 5.00195 8.00049 2.00195 7.00049C5.00195 6.00049 9.50195 4.50049 11.002 1.00049" strokeWidth="1.5" strokeLinecap="round" />
                    </g>
                  </svg>
                </div>
                <div className="slider-btn post-slider-next">
                  <svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                    <g>
                      <path d="M2.99805 13.0005C3.99805 10.5005 8.99805 8.00049 11.998 7.00049C8.99805 6.00049 4.49805 4.50049 2.99805 1.00049" strokeWidth="1.5" strokeLinecap="round" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Title + tags */}
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div className="post-title-and-tag">
                  <h2>{service.title}</h2>
                  <ul className="tag-list">
                    {service.tags.map((t) => (
                      <li key={t}>
                        <a href="/services">{t}</a>
                      </li>
                    ))}
                  </ul>
                  <svg className="divider-line" width="873" height="6" viewBox="0 0 873 6" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 2.5L0 0.113249V5.88675L5 3.5V2.5ZM867.5 3.5L872.5 5.88675V0.113249L867.5 2.5V3.5ZM4.5 3.5H868V2.5H4.5V3.5Z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Overview + Key Feature */}
            <div className="row gy-4 justify-content-between mb-70">
              <div className="col-xl-5 col-lg-6">
                <h2>Service Overview</h2>
                <span className="line-break"></span>
                <p>{service.description}</p>
                <span className="line-break"></span>
                <p>{service.overview}</p>
              </div>
              <div className="col-xl-5 col-lg-6">
                <h2>Key Features</h2>
                <span className="line-break"></span>
                <p>What&rsquo;s included in {service.title}:</p>
                <span className="line-break"></span>
                <ul className="listing two">
                  {service.items.map((it) => (
                    <li key={it}>
                      <Check />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Image grid */}
            <div className="img-grp">
              <div className="row g-4">
                <div className="col-lg-4 col-md-5">
                  <img src="/assets/img/innerpages/news-insight-details-img1.jpg" alt="" />
                </div>
                <div className="col-lg-8 col-md-7">
                  <img src="/assets/img/innerpages/news-insight-details-img2.jpg" alt="" />
                </div>
              </div>
            </div>

            <span className="line-break"></span>
            <span className="line-break"></span>
            <span className="line-break"></span>
            <h2>Why Choose Us?</h2>
            <span className="line-break"></span>
            <p className="fixed-width">
              We don&rsquo;t just deliver a project — we become a long-term partner focused on real
              business outcomes. Here&rsquo;s what sets working with Code255 apart:
            </p>
            <span className="line-break"></span>
            <span className="line-break"></span>
            <div className="row g-4">
              {serviceWhyChoose.map((reason, i) => (
                <div className="col-lg-3 col-md-4 col-sm-6" key={reason}>
                  <div className={`single-service ${singleServiceVariant[i] || ""}`}>
                    <h5>
                      <span>{i + 1}.</span> {reason}
                    </h5>
                  </div>
                </div>
              ))}
              <div className="col-lg-3 col-md-4 col-sm-6 d-flex align-items-center justify-content-sm-center">
                <a href="/contact" className="contact-btn">
                  Start The Journey
                  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </a>
              </div>
            </div>

            <span className="line-break"></span>
            <span className="line-break"></span>
            <span className="line-break"></span>
            <div className="img-grp">
              <div className="row g-4">
                <div className="col-lg-8 col-md-7">
                  <img src="/assets/img/innerpages/service-details-img1.jpg" alt="" />
                </div>
                <div className="col-lg-4 col-md-5">
                  <img src="/assets/img/innerpages/service-details-img2.jpg" alt="" />
                </div>
              </div>
            </div>
          </div>

          {/* Prev / Next pagination */}
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="details-pagination two">
                <div className="single-pagination">
                  <a className="pagination-btn" href={`/services/${prev.slug}`}>
                    <img src="/assets/img/innerpages/details-pagination-btn-bg1.png" alt="" />
                    <div className="btn-content">
                      <svg width="7" height="14" viewBox="0 0 8 13" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 6.50008L8 0L2.90909 6.50008L8 13L0 6.50008Z"></path>
                      </svg>
                      Prev
                    </div>
                  </a>
                  <div className="content">
                    <h6>
                      <a href={`/services/${prev.slug}`}>{prev.title}</a>
                    </h6>
                  </div>
                </div>
                <div className="single-pagination two text-end">
                  <div className="content">
                    <h6>
                      <a href={`/services/${next.slug}`}>{next.title}</a>
                    </h6>
                  </div>
                  <a className="pagination-btn" href={`/services/${next.slug}`}>
                    <img src="/assets/img/innerpages/details-pagination-btn-bg2.png" alt="" />
                    <div className="btn-content">
                      Next
                      <svg width="7" height="14" viewBox="0 0 8 13" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 6.50008L0 0L5.09091 6.50008L0 13L8 6.50008Z"></path>
                      </svg>
                    </div>
                  </a>
                </div>
                <svg className="divider-line" width="6" height="88" viewBox="0 0 6 88" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.5 5L5.88675 0H0.113249L2.5 5H3.5ZM2.5 83L0.113249 88H5.88675L3.5 83H2.5ZM2.5 4.5V83.5H3.5V4.5H2.5Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

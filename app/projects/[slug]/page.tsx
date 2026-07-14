import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "../../components/Breadcrumb";
import { getProject, projects, site } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return { title: project.name, description: project.description };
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

const WindowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M15.75 1.125C16.0484 1.125 16.3345 1.24353 16.5455 1.4545C16.7565 1.66548 16.875 1.95163 16.875 2.25V15.75C16.875 16.0484 16.7565 16.3345 16.5455 16.5455C16.3345 16.7565 16.0484 16.875 15.75 16.875H2.25C1.95163 16.875 1.66548 16.7565 1.4545 16.5455C1.24353 16.3345 1.125 16.0484 1.125 15.75V2.25C1.125 1.95163 1.24353 1.66548 1.4545 1.4545C1.66548 1.24353 1.95163 1.125 2.25 1.125H15.75ZM2.25 0C1.65326 0 1.08097 0.237053 0.65901 0.65901C0.237053 1.08097 0 1.65326 0 2.25L0 15.75C0 16.3467 0.237053 16.919 0.65901 17.341C1.08097 17.7629 1.65326 18 2.25 18H15.75C16.3467 18 16.919 17.7629 17.341 17.341C17.7629 16.919 18 16.3467 18 15.75V2.25C18 1.65326 17.7629 1.08097 17.341 0.65901C16.919 0.237053 16.3467 0 15.75 0L2.25 0Z" />
      <path d="M7.71176 5.22678C7.76414 5.27903 7.8057 5.3411 7.83406 5.40944C7.86242 5.47778 7.87701 5.55104 7.87701 5.62503C7.87701 5.69902 7.86242 5.77228 7.83406 5.84062C7.8057 5.90895 7.76414 5.97103 7.71176 6.02328L4.73388 9.00003L7.71176 11.9768C7.81738 12.0824 7.87672 12.2257 7.87672 12.375C7.87672 12.5244 7.81738 12.6677 7.71176 12.7733C7.60613 12.8789 7.46288 12.9382 7.31351 12.9382C7.16413 12.9382 7.02088 12.8789 6.91526 12.7733L3.54026 9.39828C3.48787 9.34603 3.44631 9.28395 3.41795 9.21562C3.3896 9.14728 3.375 9.07402 3.375 9.00003C3.375 8.92604 3.3896 8.85278 3.41795 8.78444C3.44631 8.7161 3.48787 8.65403 3.54026 8.60178L6.91526 5.22678C6.96751 5.17439 7.02958 5.13283 7.09792 5.10448C7.16626 5.07612 7.23952 5.06152 7.31351 5.06152C7.38749 5.06152 7.46076 5.07612 7.52909 5.10448C7.59743 5.13283 7.6595 5.17439 7.71176 5.22678ZM10.2903 5.22678C10.2379 5.27903 10.1963 5.3411 10.168 5.40944C10.1396 5.47778 10.125 5.55104 10.125 5.62503C10.125 5.69902 10.1396 5.77228 10.168 5.84062C10.1963 5.90895 10.2379 5.97103 10.2903 6.02328L13.2681 9.00003L10.2903 11.9768C10.1846 12.0824 10.1253 12.2257 10.1253 12.375C10.1253 12.5244 10.1846 12.6677 10.2903 12.7733C10.3959 12.8789 10.5391 12.9382 10.6885 12.9382C10.8379 12.9382 10.9811 12.8789 11.0868 12.7733L14.4618 9.39828C14.5141 9.34603 14.5557 9.28395 14.5841 9.21562C14.6124 9.14728 14.627 9.07402 14.627 9.00003C14.627 8.92604 14.6124 8.85278 14.5841 8.78444C14.5557 8.7161 14.5141 8.65403 14.4618 8.60178L11.0868 5.22678C11.0345 5.17439 10.9724 5.13283 10.9041 5.10448C10.8358 5.07612 10.7625 5.06152 10.6885 5.06152C10.6145 5.06152 10.5413 5.07612 10.4729 5.10448C10.4046 5.13283 10.3425 5.17439 10.2903 5.22678Z" />
    </g>
  </svg>
);

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const domain = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const slides = project.gallery.length ? project.gallery : [null];

  return (
    <>
      <Breadcrumb title={project.name} current="Projects" />

      {/* Portfolio Details Page */}
      <div className="portfolio-details-page mb-130">
        <div className="container">
          <div className="details-content-wrap portfolio-details mb-130">
            {/* Title + tags */}
            <div className="post-title-and-tag">
              <h2>{project.name}</h2>
              <ul className="tag-list">
                {project.tags.map((t) => (
                  <li key={t}>
                    <a href="/projects">{t}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Slider + info box */}
            <div className="post-thumb mb-70">
              <div className="swiper service-details-post-slider">
                <div className="swiper-wrapper">
                  {slides.map((img, i) => (
                    <div className="swiper-slide" key={i}>
                      {img ? (
                        <img src={img} alt={`${project.name} by Code255`} />
                      ) : (
                        <div className="c255-visual" style={{ borderRadius: 0, aspectRatio: "16 / 9" }}>
                          <span>{project.name}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-xl-8 col-lg-10">
                  <div className="portfolio-details-info-area">
                    <ul className="info-box">
                      <li className="info-item"><strong>Industry:</strong> {project.category}</li>
                      <li className="info-item"><strong>Client:</strong> {project.name}</li>
                      <li className="info-item"><strong>Solution:</strong> {project.services[0]}</li>
                      <li className="info-item"><strong>Date:</strong> {project.year}</li>
                    </ul>
                    <div className="btn-area">
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="primary-btn3 btn-hover">
                        {domain}
                        <span></span>
                      </a>
                    </div>
                  </div>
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

            {/* Projects Summary */}
            <h2>Project Summary</h2>
            <span className="line-break"></span>
            <div className="row g-4 justify-content-between">
              <div className="col-xl-5 col-lg-6">
                <h5>Client Needs:</h5>
                <span className="line-break two"></span>
                <p>{project.clientNeeds}</p>
              </div>
              <div className="col-xl-5 col-lg-6">
                <h5>Our Approach:</h5>
                <span className="line-break two"></span>
                <p>{project.approach}</p>
              </div>
            </div>

            <span className="line-break"></span>
            <span className="line-break"></span>
            <span className="line-break"></span>
            <div className="row gy-5 justify-content-between">
              <div className="col-xl-5 col-lg-6">
                <h2>Services Provided</h2>
                <span className="line-break"></span>
                <p>The specific services we delivered for this project:</p>
                <span className="line-break"></span>
                <ul className="listing four">
                  {project.services.map((s) => (
                    <li key={s}>
                      <WindowIcon />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-xl-5 col-lg-6">
                <h2>Challenges</h2>
                <span className="line-break"></span>
                <p>{project.challenge}</p>
              </div>
            </div>

            <span className="line-break"></span>
            <span className="line-break"></span>
            <span className="line-break"></span>
            <div className="img-grp">
              <div className="row g-lg-4 g-md-3 g-4">
                <div className="col-lg-4 col-md-4">
                  <img src="/assets/img/innerpages/portfolio-details-img1.jpg" alt="" />
                </div>
                <div className="col-lg-5 col-md-5">
                  <img src="/assets/img/innerpages/portfolio-details-img2.jpg" alt="" />
                </div>
                <div className="col-lg-3 col-md-3">
                  <img src="/assets/img/innerpages/portfolio-details-img3.jpg" alt="" />
                </div>
              </div>
            </div>

            <span className="line-break"></span>
            <span className="line-break"></span>
            <span className="line-break"></span>
            <div className="row gy-5 justify-content-between">
              <div className="col-xl-5 col-lg-6">
                <h2>Results &amp; Impact</h2>
                <span className="line-break"></span>
                <p>The measurable difference the project made for the client:</p>
                <span className="line-break"></span>
                <ul className="listing two">
                  {project.results.map((r) => (
                    <li key={r}>
                      <Check />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-xl-5 col-lg-6">
                <div className="testimonial-area">
                  <p>{project.testimonial.quote}</p>
                  <span>{project.testimonial.author}</span>
                  <svg className="quote" width="106" height="96" viewBox="0 0 106 96" xmlns="http://www.w3.org/2000/svg">
                    <path d="M74.9098 0.333984C56.8573 0.333984 43.8239 15.1213 43.8239 37.0192C43.9369 68.8313 68.0426 91.3236 102.819 95.6415C106.041 96.0452 107.284 91.604 104.317 90.2974C90.9784 84.4094 84.2356 76.94 83.3652 69.5491C82.7152 64.0256 85.739 59.1862 89.5428 58.2778C99.3942 55.9282 105.996 43.754 105.996 31.176C105.996 22.9962 102.721 15.1514 96.8909 9.36741C91.0611 3.5834 83.1543 0.333984 74.9098 0.333984ZM7.08593 0.333984C-10.9665 0.333984 -24 15.1213 -24 37.0192C-23.887 68.8313 0.218765 91.3236 34.9954 95.6415C38.2171 96.0452 39.4605 91.604 36.4932 90.2974C23.1545 84.4094 16.4117 76.94 15.5413 69.5491C14.8913 64.0256 17.9151 59.1862 21.7189 58.2778C31.5703 55.9282 38.1719 43.754 38.1719 31.176C38.1719 22.9962 34.8968 15.1514 29.067 9.36741C23.2373 3.5834 15.3304 0.333984 7.08593 0.333984Z" />
                  </svg>
                </div>
              </div>
            </div>

            <span className="line-break"></span>
            <span className="line-break"></span>
            <span className="line-break"></span>
            {project.image ? (
              <img src={project.image} alt={`${project.name} website`} style={{ width: "100%", borderRadius: 16 }} />
            ) : (
              <div className="c255-visual" style={{ aspectRatio: "16 / 7" }}>
                <span>{project.name}</span>
              </div>
            )}

            <span className="line-break"></span>
            <span className="line-break"></span>
            <div className="social-area">
              <h6>Share:</h6>
              <ul className="social-link">
                <li>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(project.url)}`} target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-facebook"></i>
                  </a>
                </li>
                <li>
                  <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(project.url)}`} target="_blank" rel="noopener noreferrer">
                    <i className="bi bi-twitter-x"></i>
                  </a>
                </li>
                <li>
                  <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(project.url)}`} target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                </li>
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                    <i className="bx bxl-instagram"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Prev / Next pagination */}
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="details-pagination two">
                <div className="single-pagination">
                  <a className="pagination-btn" href={`/projects/${prev.slug}`}>
                    <img src="/assets/img/innerpages/details-pagination-btn-bg1.png" alt="" />
                    <div className="btn-content">
                      <svg width="7" height="14" viewBox="0 0 8 13" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 6.50008L8 0L2.90909 6.50008L8 13L0 6.50008Z"></path>
                      </svg>
                      Prev
                    </div>
                  </a>
                  <div className="content">
                    <h2><a href={`/projects/${prev.slug}`}>{prev.name}</a></h2>
                  </div>
                </div>
                <div className="single-pagination two text-end">
                  <div className="content">
                    <h2><a href={`/projects/${next.slug}`}>{next.name}</a></h2>
                  </div>
                  <a className="pagination-btn" href={`/projects/${next.slug}`}>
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

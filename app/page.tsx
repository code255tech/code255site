import { Arrow, PrimaryBtn, SectionTitle } from "./components/ui";
import { articles, founder, projects, site, testimonials } from "@/lib/site";

const featuredProjects = projects.slice(0, 4);

// Decorative service icons from the theme, one per service (in order).
const serviceIcons = [
  <svg key="i0" width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
    <path d="M53.9531 36.9609C56.3203 34.8633 57.5859 32.4844 57.5859 30C57.5859 27.4688 56.25 25.0078 53.7305 22.8516C56.2383 20.707 57.5859 18.2578 57.5859 15.6914C57.5859 11.9062 54.668 8.35547 49.3594 5.70703C44.1094 3.08203 37.125 1.62891 29.707 1.62891C22.2891 1.62891 15.293 3.08203 10.043 5.70703C4.73438 8.35547 1.81641 11.9062 1.81641 15.6914C1.81641 18.2578 3.15234 20.707 5.67188 22.8516C3.15234 25.0078 1.81641 27.4688 1.81641 30C1.81641 32.5664 3.15234 35.0156 5.67188 37.1602C3.15234 39.3164 1.81641 41.7773 1.81641 44.3086C1.81641 48.0938 4.73438 51.6445 10.043 54.293C15.293 56.918 22.2773 58.3711 29.6953 58.3711C37.1133 58.3711 44.0977 56.9297 49.3477 54.293C50.168 53.8828 50.9414 53.4492 51.6445 52.9922C55.5938 50.5898 57.9492 47.5078 57.9492 44.1562C57.9492 41.5195 56.4844 39.0586 53.9531 36.9609ZM2.28516 15.6914C2.28516 8.20312 14.5781 2.09766 29.6953 2.09766C44.8125 2.09766 57.1055 8.1914 57.1055 15.6914C57.1055 23.1797 44.8125 29.2852 29.6953 29.2852C14.5781 29.2852 2.28516 23.1797 2.28516 15.6914ZM29.6953 43.5938C14.5781 43.5938 2.28516 37.4883 2.28516 30C2.28516 27.5859 3.58594 25.2305 6.03516 23.1563C7.16016 24.0586 8.49609 24.9141 10.043 25.6758C15.293 28.3008 22.2773 29.7539 29.6953 29.7539C37.1133 29.7539 44.0977 28.3125 49.3477 25.6758C50.8945 24.9023 52.2305 24.0586 53.3555 23.1563C55.8047 25.2305 57.1055 27.5977 57.1055 30C57.1055 37.4883 44.8125 43.5938 29.6953 43.5938Z" />
  </svg>,
  <svg key="i1" width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
    <path d="M44.297 15.7031C44.1681 7.92188 37.8048 1.64062 30.0001 1.64062C22.1954 1.64062 15.8321 7.93359 15.7032 15.7031C12.129 15.7617 8.76572 17.1211 6.14072 19.582C3.36338 22.1953 1.75791 25.7461 1.64072 29.5547C1.52354 33.3633 2.89463 37.0078 5.51963 39.7852C8.13291 42.5625 11.6837 44.168 15.4923 44.2852H15.6915C15.7501 47.8594 17.1095 51.2344 19.5704 53.8477C22.1837 56.625 25.7345 58.2305 29.5431 58.3477C29.6954 58.3477 29.8478 58.3594 29.9884 58.3594C33.6446 58.3594 37.1017 56.9883 39.7735 54.4805C42.5509 51.8672 44.1563 48.3164 44.2735 44.5078V44.3086C52.0548 44.1797 58.336 37.8164 58.336 30.0117C58.3595 22.1953 52.0665 15.832 44.297 15.7031ZM30.0001 2.10938C37.547 2.10938 43.6993 8.19141 43.8282 15.7031C36.9376 15.8086 31.2188 20.8242 30.0001 27.3867C29.5079 24.7148 28.2657 22.2305 26.3556 20.2031C23.7423 17.4258 20.1915 15.8203 16.3829 15.7031H16.1837C16.3009 8.19141 22.4532 2.10938 30.0001 2.10938Z" />
  </svg>,
  <svg key="i2" width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
    <path d="M54.5747 39.1407C52.6997 36.1993 50.2388 33.1055 47.3443 30.0001C50.2388 26.8946 52.6997 23.8008 54.5747 20.8594C58.3833 14.8946 59.356 10.2423 57.3404 7.74616C55.313 5.26178 50.5552 5.2735 43.9458 7.79303C39.6333 9.43366 34.8521 12.0118 30.0005 15.2813C25.1607 12.0118 20.3794 9.44538 16.0552 7.79303C9.44584 5.2735 4.68802 5.26178 2.66068 7.74616C0.633335 10.2305 1.61771 14.8946 5.4263 20.8594C7.3013 23.8008 9.76224 26.9063 12.6568 30.0001C9.76224 33.1055 7.3013 36.1993 5.4263 39.1407C1.61771 45.1055 0.645054 49.7579 2.66068 52.254C3.66849 53.4844 5.34427 54.1055 7.59427 54.1055C9.86771 54.1055 12.7271 53.4727 16.0552 52.2071C20.3677 50.5665 25.149 47.9883 30.0005 44.7188C34.8404 47.9883 39.6216 50.5665 43.9458 52.2071C47.274 53.4727 50.1333 54.1055 52.4068 54.1055C54.6568 54.1055 56.3326 53.4844 57.3404 52.254C59.3677 49.7696 58.3833 45.1172 54.5747 39.1407Z" />
  </svg>,
  <svg key="i3" width="55" height="58" viewBox="0 0 55 58" xmlns="http://www.w3.org/2000/svg">
    <path d="M53.8125 2.11719C52.4414 1.8125 50.6484 1.37891 48.8086 0.652344L48.6445 0.582031L48.5391 0.722656C44.8477 5.60938 41.0977 8.22266 37.4648 10.7422C37.1367 10.9766 36.8086 11.1992 36.4805 11.4336C32.8359 13.8945 28.5469 17 24.3281 21.2773C20.9062 24.6641 17.4258 28.9063 14.0625 33.0078C13.4414 33.7695 12.8086 34.5312 12.1875 35.293C7.89844 40.3906 4.04297 44.6797 0.1875 45.5703L0.0117188 45.6172V48.6172L0.0468749 48.6758C1.41797 51.125 3.23438 54.3125 5.08594 57.2773L5.21484 57.4883L5.41406 57.3477C9.15234 54.8281 12.9375 49.8828 16.6055 45.1133C16.9336 44.6797 17.2617 44.2461 17.6016 43.8242C21.2227 39.0312 25.5 33.5703 29.707 29.4102C33.1055 25.9766 36.5742 23.2695 39.9258 20.6562C40.5469 20.1641 41.1797 19.6836 41.8125 19.1797C46.1367 15.6758 50.0391 12.207 53.9883 5.22266L54.0234 5.16406V2.15234L53.8125 2.11719Z" />
  </svg>,
  <svg key="i4" width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
    <path d="M44.297 15.7031C44.1681 7.92188 37.8048 1.64062 30.0001 1.64062C22.1954 1.64062 15.8321 7.93359 15.7032 15.7031C12.129 15.7617 8.76572 17.1211 6.14072 19.582C3.36338 22.1953 1.75791 25.7461 1.64072 29.5547C1.52354 33.3633 2.89463 37.0078 5.51963 39.7852C8.13291 42.5625 11.6837 44.168 15.4923 44.2852H15.6915C15.7501 47.8594 17.1095 51.2344 19.5704 53.8477C22.1837 56.625 25.7345 58.2305 29.5431 58.3477C29.6954 58.3477 29.8478 58.3594 29.9884 58.3594C33.6446 58.3594 37.1017 56.9883 39.7735 54.4805C42.5509 51.8672 44.1563 48.3164 44.2735 44.5078V44.3086C52.0548 44.1797 58.336 37.8164 58.336 30.0117C58.3595 22.1953 52.0665 15.832 44.297 15.7031Z" />
  </svg>,
];

const capabilities = [
  "Digital Strategy",
  "Custom Software",
  "Web & Web Apps",
  "Mobile Apps",
  "Artificial Intelligence",
  "Business Automation",
  "UI/UX Design",
  "Cloud & Integration",
];

const services = [
  {
    slug: "custom-software-development",
    title: "Custom Software\nDevelopment",
    text: "Business systems designed around how your organization actually works — ERP, CRM, portals and industry platforms.",
    tags: ["+ ERP & CRM", "+ Industry Platforms", "+ Internal Tools"],
    img: "/assets/img/home3/service-img1.jpg",
  },
  {
    slug: "web-development",
    title: "Web & Web App\nDevelopment",
    text: "Modern, mobile-first digital experiences that are fast, secure, scalable and built for conversion.",
    tags: ["+ Corporate Websites", "+ E-commerce", "+ Web Applications"],
    img: "/assets/img/home3/service-img2.jpg",
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial\nIntelligence",
    text: "Practical AI that improves productivity — assistants, intelligent automation and data-driven insights.",
    tags: ["+ AI Assistants", "+ AI Workflows", "+ Business Insights"],
    img: "/assets/img/home3/service-img3.jpg",
  },
  {
    slug: "business-automation",
    title: "Business\nAutomation",
    text: "Replace repetitive manual work with structured, connected digital workflows and system integrations.",
    tags: ["+ Workflow Automation", "+ Communication", "+ Integrations"],
    img: "/assets/img/home3/service-img4.jpg",
  },
  {
    slug: "branding-creative-design",
    title: "Branding &\nUI/UX Design",
    text: "Strong digital identities and interfaces people love to use — simple, intuitive and on-brand.",
    tags: ["+ Brand Identity", "+ UI/UX Design", "+ Digital Experience"],
    img: "/assets/img/home3/service-img5.jpg",
  },
];

const whyChoose = [
  { icon: "⚙", title: "Strategic Thinking", text: "We start with your business and challenges — not technology. The right solution comes from understanding the problem first." },
  { icon: "◈", title: "Customized Solutions", text: "No one-size-fits-all packages. Every solution is designed around your industry, goals, customers and growth plans." },
  { icon: "↻", title: "Complete Transformation", text: "From strategy and branding to software, automation, AI and marketing — one connected transformation ecosystem." },
  { icon: "✦", title: "Innovation-Driven", text: "We continuously explore emerging technologies to create better opportunities for our clients." },
  { icon: "↗", title: "Business-Focused", text: "We focus on outcomes: better efficiency, better experiences and better growth opportunities." },
  { icon: "∞", title: "Long-Term Partnership", text: "We don't see projects as one-time deliveries — we support you throughout your digital journey." },
];

export default function Home() {
  return (
    <>
      {/* Banner */}
      <div className="home3-banner-section">
        <div className="container-fluid">
          <div className="row gy-5 flex-row-reverse align-items-center justify-content-between">
            <div className="col-lg-6 d-lg-block d-none">
              <div className="home3-video-wrapper">
                <div className="video-area">
                  <div className="c255-visual">
                    <span>Simplify. Innovate. Transform. You Grow.</span>
                  </div>
                  <img src="/assets/img/home3/banner-video-shape.png" alt="" className="banner-vector" />
                  <div className="content">
                    <h6>{site.name} . Digital Transformation</h6>
                    <span>(Since {site.founded})</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="banner-content-wrap">
                <div className="banner-content">
                  <span>{site.role}</span>
                  <h1>
                    Building the Future <span>Through</span> Technology.
                  </h1>
                  <p>
                    We help organizations <span>simplify, innovate</span> and transform their
                    digital presence into new opportunities for growth.
                  </p>
                  <div className="btn-and-counter-area">
                    <PrimaryBtn href="/contact" variant="two" />
                    <div className="counter-area">
                      <div className="icon">
                        <svg width="30" height="30" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                          <g>
                            <path d="M0.351903 27.6225C0.143442 27.9805 0.264614 28.4396 0.622548 28.6481C0.980482 28.8566 1.43964 28.7354 1.6481 28.3775L0.351903 27.6225ZM29 3L21.7485 7.73454L29.4745 11.6472L29 3ZM20.0155 20.7406L19.3465 20.4017L20.0155 20.7406ZM1.6481 28.3775L7.7352 17.9257L6.439 17.1708L0.351903 27.6225L1.6481 28.3775ZM11.4985 17.7338L14.3075 21.5923L15.5202 20.7094L12.7112 16.851L11.4985 17.7338ZM20.6846 21.0794L26.6194 9.36065L25.2813 8.68295L19.3465 20.4017L20.6846 21.0794ZM14.3075 21.5923C15.957 23.8581 19.4184 23.5797 20.6846 21.0794L19.3465 20.4017C18.5867 21.9019 16.5099 22.0689 15.5202 20.7094L14.3075 21.5923ZM7.7352 17.9257C8.55264 16.5221 10.5425 16.4206 11.4985 17.7338L12.7112 16.851C11.1179 14.6624 7.80141 14.8315 6.439 17.1708L7.7352 17.9257Z" />
                            <circle cx="22" cy="17" r="3" />
                          </g>
                        </svg>
                      </div>
                      <div className="content">
                        <div className="number">
                          <h3>8</h3>
                          <span>Steps</span>
                        </div>
                        <p>Transformation Framework</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="banner-vector">
                  <svg width="697" height="477" viewBox="0 0 697 477" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="687" cy="10" r="10" fillOpacity="0.933333" />
                    <path d="M677 10H21C9.95429 10 1 18.9543 1 30V477" />
                    <defs>
                      <linearGradient id="paint0_linear_1535_150995" x1="336" y1="9.99999" x2="478.478" y2="449.744" gradientUnits="userSpaceOnUse">
                        <stop className="gradient-start" offset="0" />
                        <stop className="gradient-end" offset="1" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span>
                    Real Solutions, <br />Real Impact.
                  </span>
                </div>
                <ul className="social-list">
                  <li><a href={site.whatsapp}><i className="bx bxl-whatsapp"></i></a></li>
                  <li><a href={site.instagram}><i className="bx bxl-instagram-alt"></i></a></li>
                  <li><a href={`mailto:${site.email}`}><i className="bx bx-envelope"></i></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <svg className="vector" width="50" height="48" viewBox="0 0 50 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 48C38.8071 48 50 36.8071 50 23H0C0 36.8071 11.1929 48 25 48Z" />
          <path d="M26 0C35.9411 0 44 8.05888 44 18H26V0Z" />
        </svg>
      </div>

      {/* Capabilities marquee */}
      <div className="partner-area three four mb-130">
        <div className="container">
          <div className="partner-title-area wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <h6>We combine <span>Strategy + Technology + Design + Innovation + Growth</span></h6>
          </div>
        </div>
        <div className="c255-marquee">
          <div className="c255-marquee__track">
            {[...capabilities, ...capabilities].map((c, i) => (
              <a href="/services" className="c255-marquee__item" key={c + i}>
                {c}
                <span className="star">✦</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* About */}
      <div className="home3-about-section mb-130" id="about-section">
        <div className="container">
          <div className="row g-4 align-items-center justify-content-between mb-60">
            <div className="col-lg-6 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
              <SectionTitle
                eyebrow="About Code255"
                title="Technology Should Make Businesses Better."
                text={
                  <>
                    We combine software development, AI, automation, digital experiences and strategy
                    to solve <span>real-world business challenges</span> — taking a complete
                    transformation approach.
                  </>
                }
              />
            </div>
            <div className="col-xl-4 col-lg-5 wow animate fadeInRight" data-wow-delay="200ms" data-wow-duration="1500ms">
              <div className="achievment-area">
                <div className="content">
                  <h6>Our Vision</h6>
                  <p>
                    To become <span>Africa&rsquo;s leading Digital Transformation Partner</span>,
                    empowering organizations through innovative technology.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row g-4 justify-content-xl-end mb-50">
            <div className="col-xl-3 col-lg-4 col-md-6 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
              <div className="about-feature-card magnetic-item">
                <div className="card-content">
                  <div className="number">
                    <h2>08</h2>
                  </div>
                  <p>Step Transformation Framework</p>
                </div>
                <svg className="arrow" width="33" height="33" viewBox="0 0 33 33" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 32L31 2M31 2C24.3333 3.25 9.75 5.75 1 2M31 2C29.75 8.25 27.25 22 31 32" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6 wow animate fadeInDown" data-wow-delay="400ms" data-wow-duration="1500ms">
              <div className="about-feature-card two magnetic-item">
                <div className="card-content">
                  <div className="number">
                    <h2>100</h2>
                    <span>%</span>
                  </div>
                  <p>Custom-Built Solutions</p>
                </div>
              </div>
            </div>
            <div className="col-xl-5 col-lg-4 col-md-6 wow animate fadeInDown" data-wow-delay="600ms" data-wow-duration="1500ms">
              <div className="about-feature-card three magnetic-item">
                <div className="card-content">
                  <h3>Keep Reading</h3>
                  <a href="/about">
                    About Code255
                    <Arrow />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-xl-8 col-lg-10">
              <div className="contact-btn-area two">
                <h6>Every organization is unique. So is every solution we build.</h6>
                <PrimaryBtn href="/contact" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured work */}
      <div className="home3-portfolio-section">
        <div className="container">
          <div className="row mb-60 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-xl-9 col-lg-10">
              <div className="title-area">
                <div className="project-time">
                  <span>Selected Work</span>
                  <p>(Live Projects)</p>
                </div>
                <div className="section-title three white">
                  <h2>Recent Projects</h2>
                  <p>
                    Real websites and digital solutions we&rsquo;ve delivered for organizations
                    across <span>Africa and beyond</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row gy-5 justify-content-between mb-70">
            {featuredProjects.map((p, i) => (
              <div key={p.name} className="col-lg-6 col-md-6 wow animate fadeInDown" data-wow-delay={`${200 * (i + 1)}ms`} data-wow-duration="1500ms">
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
                    <span className="tag">{p.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="row">
            <div className="col-lg-12 d-flex justify-content-center">
              <PrimaryBtn href="/projects">View All Work</PrimaryBtn>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="home3-service-section pt-130 mb-130">
        <div className="container">
          <div className="row align-items-center justify-content-between mb-60">
            <div className="col-lg-6 col-md-8 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
              <SectionTitle
                eyebrow="Our Capabilities"
                title="Scope of Work."
                text={<>Technology, creativity and strategy <span>working together</span> to create real impact.</>}
              />
            </div>
            <div className="col-lg-3 col-md-3 d-md-block d-none">
              <div className="shape">
                <svg width="95" height="85" viewBox="0 0 95 85" xmlns="http://www.w3.org/2000/svg">
                  <g>
                    <path d="M16.0501 69.9674C35.5969 88.559 66.5141 87.7847 85.1057 68.238L14.3206 0.911865C-4.27094 20.4586 -3.49663 51.3758 16.0501 69.9674Z" />
                    <path d="M79.225 4.61569C92.1355 11.0232 97.4072 26.6836 90.9996 39.5941L44.2466 16.3903C50.6542 3.47983 66.3145 -1.79185 79.225 4.61569Z" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <div className="row mb-70">
            <div className="col-lg-12">
              <div className="sevices-wrap">
                {services.map((s, i) => (
                  <div key={s.title} className="single-services wow animate fadeInDown" data-wow-delay={`${200 * (i + 1)}ms`} data-wow-duration="1500ms">
                    <div className="title-area">
                      <div className="icon">{serviceIcons[i]}</div>
                      <h3>
                        <a href={`/services/${s.slug}`}>
                          {s.title.split("\n").map((line, idx) => (
                            <span key={idx}>{line}{idx === 0 ? <br /> : null}</span>
                          ))}
                        </a>
                      </h3>
                    </div>
                    <div className="services-img">
                      <img src={s.img} alt="" />
                    </div>
                    <div className="content">
                      <p>{s.text}</p>
                      <ul className="tag-list">
                        {s.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="button-area">
                      <div className="details-btn">
                        <a href={`/services/${s.slug}`} className="primary-btn3 three transparent btn-hover">
                          View Details
                          <Arrow />
                          <span></span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="row justify-content-center wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-xl-8 col-lg-10">
              <div className="contact-btn-area two">
                <h6>Let&rsquo;s find the right combination of technology for your goals.</h6>
                <PrimaryBtn href="/contact" variant="two" />
              </div>
            </div>
          </div>
        </div>
        <svg className="section-vector" width="300" height="372" viewBox="0 0 300 372" xmlns="http://www.w3.org/2000/svg">
          <g>
            <circle cx="320" cy="52" r="270" transform="rotate(180 320 52)" strokeWidth="100" />
          </g>
        </svg>
      </div>

      {/* Process */}
      <div className="home3-process-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-7">
              <div className="process-wrapper">
                <div className="section-title three white mb-60 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
                  <span>Our Framework</span>
                  <h2>From Idea to Impact.</h2>
                </div>
                <div className="process-card-area">
                  <div className="row gy-md-5 gy-4 justify-content-between">
                    <div className="col-xl-5 col-md-6 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
                      <div className="process-card2">
                        <div className="step-no">
                          <span>Step</span>
                          <strong>01</strong>
                        </div>
                        <h4>Discover &amp; <br /> Strategize</h4>
                      </div>
                    </div>
                    <div className="col-xl-5 col-md-6 wow animate fadeInRight" data-wow-delay="400ms" data-wow-duration="1500ms">
                      <div className="process-card2 two">
                        <h4>Design &amp; <br /> Build</h4>
                        <div className="step-no">
                          <span>Step</span>
                          <strong>02</strong>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-7 col-md-6 wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                      <div className="process-card2 three">
                        <h4>Launch, Optimize <br /> &amp; Scale</h4>
                        <div className="step-no">
                          <span>Step</span>
                          <strong>03</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                  <svg className="vector" width="204" height="650" viewBox="0 0 204 650" xmlns="http://www.w3.org/2000/svg">
                    <path
                      id="theMotionPath11"
                      d="M0 1H79C90.0457 1 99 9.9543 99 21V280C99 291.046 107.954 300 119 300H183C194.046 300 203 308.954 203 320V629C203 640.046 194.046 649 183 649H110"
                    />
                    <circle cx="0" cy="0" r="3">
                      <animateMotion dur="4s" begin="0s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#theMotionPath11" />
                      </animateMotion>
                    </circle>
                  </svg>
                </div>
              </div>
            </div>
            <div className="col-lg-5 p-0">
              <div className="founder-area">
                <svg className="quote" width="136" height="152" viewBox="0 0 136 152" xmlns="http://www.w3.org/2000/svg">
                  <g>
                    <path d="M99.6484 20.2667C78.5409 20.2667 63.3017 37.5566 63.3017 63.1602C63.4339 100.356 91.6191 126.655 132.281 131.703C136.048 132.175 137.502 126.982 134.032 125.455C118.436 118.57 110.552 109.837 109.535 101.195C108.775 94.7369 112.31 89.0785 116.758 88.0164C128.276 85.2691 135.995 71.0347 135.995 56.3282C135.995 46.7641 132.166 37.5917 125.349 30.8289C118.533 24.066 109.288 20.2667 99.6484 20.2667ZM20.3466 20.2667C-0.760849 20.2667 -16 37.5566 -16 63.1602C-15.8678 100.356 12.3173 126.655 52.9793 131.703C56.7461 132.175 58.2 126.982 54.7305 125.455C39.1345 118.57 31.2506 109.837 30.2329 101.195C29.4729 94.7369 33.0085 89.0785 37.456 88.0164C48.9746 85.2691 56.6933 71.0347 56.6933 56.3282C56.6933 46.7641 52.8639 37.5917 46.0476 30.8289C39.2313 24.066 29.9864 20.2667 20.3466 20.2667Z" />
                  </g>
                </svg>
                <div className="founder-content">
                  <svg width="200" height="6" viewBox="0 0 200 6" xmlns="http://www.w3.org/2000/svg">
                    <g>
                      <path d="M5 2.5L0 0.113249V5.88675L5 3.5V2.5ZM200 3L195 0.113249V5.88675L200 3ZM4.5 3.5H195.5V2.5H4.5V3.5Z" />
                    </g>
                  </svg>
                  <p>{founder.quote}</p>
                  <div className="founder-name-and-desig">
                    <h5>{founder.name}</h5>
                    <span>{founder.role}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer feedback */}
      <div className="home3-testimonial-section mb-120">
        <div className="container">
          <div className="row g-4 mb-70 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-lg-9">
              <div className="section-title three">
                <span>Customer Feedback</span>
                <div className="title-and-content">
                  <h2>What Our Clients Say.</h2>
                  <p>Real results for <span>real businesses</span> across industries and borders.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 d-flex justify-content-lg-end align-items-lg-end">
              <div className="rating-area">
                <div className="rating">
                  <ul className="star">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <li key={s}><i className="bi bi-star-fill"></i></li>
                    ))}
                  </ul>
                  <span>HAPPY CLIENTS</span>
                </div>
              </div>
            </div>
          </div>
          <div className="row mb-70">
            <div className="col-lg-12">
              <div className="swiper home3-testimonial-slider">
                <div className="swiper-wrapper">
                  {testimonials.map((t) => (
                    <div className="swiper-slide" key={t.name}>
                      <div className="testimonial-card3">
                        <div className="testimonial-content-wrap">
                          <div className="author-area">
                            <div className="author-img">
                              <div className="c255-avatar">
                                {t.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                              </div>
                            </div>
                            <div className="author-content">
                              <h5>{t.name}</h5>
                              <span>{t.role}</span>
                            </div>
                          </div>
                          <span>{t.title}</span>
                          <p>{t.quote}</p>
                          <svg className="quote" width="70" height="52" viewBox="0 0 70 52" xmlns="http://www.w3.org/2000/svg">
                            <g>
                              <path d="M16.7409 0.333496C26.4614 0.333496 33.4795 8.29592 33.4795 20.0871C33.4186 37.2167 20.4386 49.3279 1.71268 51.6529C-0.0220413 51.8703 -0.691584 49.4789 0.906189 48.7753C8.08856 45.6049 11.7193 41.5829 12.188 37.6032C12.538 34.629 10.9098 32.0231 8.86158 31.534C3.55697 30.2688 0.00230554 23.7135 0.00230554 16.9407C0.00230554 12.5362 1.76583 8.31211 4.90492 5.19765C8.04401 2.08318 12.3015 0.333496 16.7409 0.333496ZM53.2614 0.333496C62.982 0.333496 70 8.29592 70 20.0871C69.9391 37.2167 56.9591 49.3279 38.2332 51.6529C36.4985 51.8703 35.829 49.4789 37.4267 48.7753C44.6091 45.6049 48.2398 41.5829 48.7085 37.6032C49.0585 34.629 47.4303 32.0231 45.3821 31.534C40.0775 30.2688 36.5228 23.7135 36.5228 16.9407C36.5228 12.5362 38.2864 8.31211 41.4255 5.19765C44.5645 2.08318 48.8221 0.333496 53.2614 0.333496Z" />
                            </g>
                          </svg>
                        </div>
                        <a href={t.url} target="_blank" rel="noopener noreferrer" className="video-player" aria-label={`Visit ${t.name}`}>
                          <svg width="12" height="12" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" fill="none" stroke="currentColor" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 d-flex justify-content-center">
              <div className="swiper-pagination1"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Why choose */}
      <div className="home3-service-section mb-130" style={{ paddingTop: 130 }}>
        <div className="container">
          <div className="row justify-content-center text-center mb-60 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-lg-7">
              <SectionTitle
                eyebrow="Why Code255"
                title="More Than a Technology Provider."
                text={<>A partner that understands your goals — and helps you <span>achieve them</span>.</>}
              />
            </div>
          </div>
          <div className="row g-4">
            {whyChoose.map((w, i) => (
              <div key={w.title} className="col-lg-4 col-md-6 wow animate fadeInUp" data-wow-delay={`${150 * (i + 1)}ms`} data-wow-duration="1500ms">
                <div className="c255-feature">
                  <div className="c255-ic">{w.icon}</div>
                  <h4>{w.title}</h4>
                  <p>{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products teaser */}
      <div className="home3-blog-section mb-130">
        <div className="container">
          <div className="row justify-content-center mb-60 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-lg-6 text-center">
              <SectionTitle
                title="Our Products."
                text={<>Digital products that connect organizations with people in <span>simpler, smarter ways</span>.</>}
              />
            </div>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-lg-6 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
              <div className="c255-product">
                <div className="c255-visual"><span>SKANI</span></div>
                <div className="c255-product-body">
                  <span className="eyebrow">Digital Business Experience</span>
                  <h3>SKANI</h3>
                  <p>One smart, mobile-first experience that brings all of a business&rsquo;s important information together — accessed by QR code or link.</p>
                  <ul>
                    <li>Business info, services &amp; contact points</li>
                    <li>Menus, catalogues, media &amp; promotions</li>
                    <li>Call, WhatsApp, directions &amp; social in one place</li>
                  </ul>
                  <div className="btn-wrap">
                    <PrimaryBtn href="/products/skani">Explore SKANI</PrimaryBtn>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow animate fadeInRight" data-wow-delay="400ms" data-wow-duration="1500ms">
              <div className="c255-product">
                <div className="c255-visual"><span>255 Virtual Tours</span></div>
                <div className="c255-product-body">
                  <span className="eyebrow">Immersive Experiences</span>
                  <h3>255 Virtual Tours</h3>
                  <p>Interactive 360° virtual tours that let customers explore physical spaces from anywhere, on any device.</p>
                  <ul>
                    <li>Interactive 360° navigation</li>
                    <li>Information hotspots &amp; multimedia</li>
                    <li>Great for hospitality, real estate &amp; education</li>
                  </ul>
                  <div className="btn-wrap">
                    <PrimaryBtn href="/products/255-virtual-tours">Explore Virtual Tours</PrimaryBtn>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest insights */}
      <div className="home5-blog-section mb-130">
        <div className="container">
          <div className="row g-4 justify-content-between align-items-lg-end mb-60 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-xxl-5 col-lg-7 col-md-7">
              <div className="section-title three">
                <span>Innovative Thinking</span>
                <h2>Latest Insights.</h2>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 d-flex justify-content-lg-end">
              <a href="/insights" className="view-btn">
                View All Insights
                <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </a>
            </div>
          </div>
          <div className="row gy-5 justify-content-center">
            {articles.map((a, i) => (
              <div
                key={a.slug}
                className={`${articles.length >= 3 ? "col-lg-4" : "col-lg-6"} col-md-6 wow animate fadeInDown`}
                data-wow-delay={`${200 * (i + 1)}ms`}
                data-wow-duration="1500ms"
              >
                <div className="blog-card3">
                  <a href={`/insights/${a.slug}`} className="blog-img">
                    <img src={a.image} alt={a.title} />
                  </a>
                  <div className="blog-content-wrap">
                    <div className="blog-content">
                      <ul className="blog-meta">
                        <li>
                          <a href="/insights" className="category">
                            <svg width="8" height="8" viewBox="0 0 8 8" xmlns="http://www.w3.org/2000/svg">
                              <g>
                                <path d="M0.800781 8V0L7.20078 4L0.800781 8Z" />
                              </g>
                            </svg>
                            {a.category}
                          </a>
                        </li>
                        <li>
                          <a href={`/insights/${a.slug}`} className="blog-date">
                            <svg width="8" height="8" viewBox="0 0 8 8" xmlns="http://www.w3.org/2000/svg">
                              <circle cx="4" cy="4" r="3.5" />
                            </svg>
                            {a.date}
                          </a>
                        </li>
                      </ul>
                      <h4>
                        <a href={`/insights/${a.slug}`}>{a.title}</a>
                      </h4>
                    </div>
                    <a href={`/insights/${a.slug}`} className="read-more-btn">
                      <span>Read More</span>
                      <div className="icon">
                        <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll text CTA */}
      <div className="home3-scroll-text-area">
        {[0, 1].map((g) => (
          <div key={g} className="scroll-text" aria-hidden={g === 1 ? true : undefined}>
            {["Simplify", "Innovate", "Transform", "You Grow"].map((word) => (
              <a href="/contact" key={word + g}>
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

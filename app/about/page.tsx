import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import { site, testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Code255 is a Digital Transformation Partner combining software, AI, automation, design and strategy to solve real business challenges.",
};

const BtnArrow = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const StepCheck = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="8" />
    <g>
      <path d="M10.7565 5.20404C10.8947 5.07172 11.0787 4.99857 11.2695 5.00002C11.4604 5.00147 11.6433 5.07742 11.7795 5.21183C11.9157 5.34624 11.9947 5.5286 11.9997 5.72044C12.0048 5.91228 11.9355 6.09858 11.8065 6.24004L7.89085 11.1635C7.82352 11.2364 7.74226 11.2949 7.65192 11.3355C7.56158 11.3761 7.46403 11.398 7.36509 11.3999C7.26614 11.4017 7.16785 11.3835 7.07608 11.3463C6.98431 11.309 6.90094 11.2536 6.83097 11.1832L4.23426 8.57251C4.16195 8.50477 4.10395 8.42307 4.06372 8.3323C4.02349 8.24153 4.00186 8.14354 4.00011 8.04418C3.99837 7.94482 4.01655 7.84612 4.05357 7.75398C4.09059 7.66184 4.14569 7.57813 4.21558 7.50787C4.28547 7.4376 4.36872 7.3822 4.46037 7.34498C4.55202 7.30777 4.65019 7.28949 4.74901 7.29124C4.84784 7.29299 4.9453 7.31474 5.03559 7.35519C5.12588 7.39563 5.20713 7.45395 5.27452 7.52665L7.32951 9.59174L10.7378 5.22575C10.744 5.21816 10.7495 5.21091 10.7565 5.20404Z" />
    </g>
  </svg>
);

const SparkleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M13.5263 8.297C10.5619 6.97028 8.38276 4.27662 7.77418 1C7.16559 4.27662 4.98647 6.97028 2.02207 8.297C1.45275 8.55833 0 8.96037 0 8.96037C0 8.96037 1.43312 9.36241 2.02207 9.62373C4.98647 10.9505 7.16559 13.6642 7.77418 16.9207C8.38276 13.6441 10.5619 10.9505 13.5263 9.62373C14.0956 9.36241 15.5484 8.96037 15.5484 8.96037C15.5484 8.96037 14.1152 8.55833 13.5263 8.297Z" />
      <path d="M20.8023 15.9137C19.0355 15.1297 17.7594 13.5216 17.3864 11.5918C17.033 13.5216 15.7373 15.1297 13.9705 15.9137C13.6367 16.0745 12.7729 16.2957 12.7729 16.2957C12.7729 16.2957 13.6171 16.5369 13.9705 16.6776C15.7373 17.4616 17.0134 19.0697 17.3864 20.9995C17.7594 19.0898 19.0355 17.4817 20.8023 16.6977C21.1361 16.5369 21.9999 16.3158 21.9999 16.3158C21.9999 16.3158 21.1361 16.0745 20.8023 15.9137Z" />
    </g>
  </svg>
);

const FeatureVector = () => (
  <svg className="vector" width="55" height="55" viewBox="0 0 55 55" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M27.5 27.4999C27.3429 27.5001 27.1876 27.4673 27.044 27.4037L0.689784 15.9453C0.484967 15.8568 0.310543 15.7102 0.188008 15.5237C0.0654737 15.3372 0.000183105 15.1189 0.000183105 14.8958C0.000183105 14.6726 0.0654737 14.4543 0.188008 14.2678C0.310543 14.0813 0.484967 13.9348 0.689784 13.8462L27.044 2.38785C27.1876 2.32432 27.3429 2.2915 27.5 2.2915C27.6571 2.2915 27.8124 2.32432 27.956 2.38785L54.3102 13.8462C54.515 13.9348 54.6894 14.0813 54.812 14.2678C54.9345 14.4543 54.9998 14.6726 54.9998 14.8958C54.9998 15.1189 54.9345 15.3372 54.812 15.5237C54.6894 15.7102 54.515 15.8568 54.3102 15.9453L27.956 27.4037C27.8124 27.4673 27.6571 27.5001 27.5 27.4999ZM4.01958 14.8958L27.5 25.1051L50.9804 14.8958L27.5 4.68639L4.01958 14.8958Z" />
      <path d="M27.5 36.6666C27.3429 36.6667 27.1876 36.6339 27.044 36.5703L0.689784 25.112C0.484967 25.0234 0.310543 24.8768 0.188008 24.6903C0.0654737 24.5038 0.000183105 24.2855 0.000183105 24.0624C0.000183105 23.8392 0.0654737 23.621 0.188008 23.4345C0.310543 23.248 0.484967 23.1014 0.689784 23.0128L11.2315 18.4295C11.5101 18.3082 11.8255 18.3026 12.1083 18.4139C12.3911 18.5253 12.6181 18.7443 12.7394 19.023C12.8606 19.3017 12.8662 19.6171 12.7549 19.8999C12.6436 20.1827 12.4245 20.4097 12.1458 20.5309L4.01958 24.0624L27.5 34.2718L50.9804 24.0624L42.8565 20.5286C42.5779 20.4073 42.3588 20.1803 42.2475 19.8975C42.1362 19.6147 42.1418 19.2993 42.2631 19.0206C42.3843 18.7419 42.6113 18.5229 42.8941 18.4116C43.1769 18.3003 43.4923 18.3059 43.7709 18.4272L54.3125 23.0105C54.5154 23.1013 54.6877 23.2489 54.8086 23.4355C54.9294 23.6221 54.9936 23.8397 54.9933 24.062C54.9931 24.2843 54.9284 24.5018 54.8072 24.6881C54.686 24.8745 54.5133 25.0217 54.3102 25.112L27.956 36.5703C27.8124 36.6339 27.6571 36.6667 27.5 36.6666Z" />
      <path d="M27.5 45.8331C27.3429 45.8332 27.1876 45.8004 27.044 45.7368L0.689784 34.2785C0.484967 34.1899 0.310543 34.0433 0.188008 33.8568C0.0654737 33.6703 0.000183105 33.4521 0.000183105 33.2289C0.000183105 33.0057 0.0654737 32.7875 0.188008 32.601C0.310543 32.4145 0.484967 32.2679 0.689784 32.1793L11.2315 27.596C11.5101 27.4747 11.8255 27.4691 12.1083 27.5805C12.3911 27.6918 12.6181 27.9109 12.7394 28.1895C12.8606 28.4682 12.8662 28.7836 12.7549 29.0664C12.6436 29.3492 12.4245 29.5762 12.1458 29.6974L4.01958 33.2289L27.5 43.4383L50.9804 33.2289L42.8565 29.6952C42.5779 29.5739 42.3588 29.3469 42.2475 29.0641C42.1362 28.7813 42.1418 28.4659 42.2631 28.1872C42.3843 27.9085 42.6113 27.6895 42.8941 27.5782C43.1769 27.4669 43.4923 27.4725 43.7709 27.5938L54.3125 32.1771C54.5154 32.2679 54.6877 32.4155 54.8086 32.6021C54.9294 32.7887 54.9936 33.0063 54.9933 33.2286C54.9931 33.4509 54.9284 33.6684 54.8072 33.8547C54.686 34.0411 54.5133 34.1883 54.3102 34.2786L27.956 45.7368C27.8124 45.8004 27.6571 45.8332 27.5 45.8331Z" />
      <path d="M27.5 55.0001C27.3429 55.0002 27.1876 54.9674 27.044 54.9038L0.689784 43.4455C0.484967 43.3569 0.310543 43.2103 0.188008 43.0238C0.0654737 42.8373 0.000183105 42.619 0.000183105 42.3959C0.000183105 42.1727 0.0654737 41.9545 0.188008 41.768C0.310543 41.5815 0.484967 41.4349 0.689784 41.3463L11.2315 36.763C11.511 36.6417 11.8264 36.6361 12.1092 36.7474C12.392 36.8588 12.619 37.0778 12.7403 37.3565C12.8616 37.6352 12.8672 37.9506 12.7559 38.2334C12.6446 38.5162 12.4256 38.7432 12.1469 38.8645L4.01958 42.3959L27.5 52.6053L50.9804 42.3959L42.8565 38.8621C42.5779 38.7408 42.3588 38.5138 42.2475 38.231C42.1362 37.9482 42.1418 37.6328 42.2631 37.3541C42.3843 37.0754 42.6113 36.8564 42.8941 36.7451C43.1769 36.6338 43.4923 36.6394 43.7709 36.7607L54.3125 41.344C54.5154 41.4348 54.6877 41.5824 54.8086 41.769C54.9294 41.9556 54.9936 42.1732 54.9933 42.3955C54.9931 42.6178 54.9284 42.8353 54.8072 43.0216C54.686 43.208 54.5133 43.3552 54.3102 43.4455L27.956 54.9038C27.8124 54.9674 27.6571 55.0002 27.5 55.0001Z" />
    </g>
  </svg>
);

const HalfCircleShape = () => (
  <div className="banner-shape">
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 100 A88 88 0 0 1 188 100" fill="none" stroke="var(--c255-lilac, #b07bf5)" strokeWidth="2.5" />
      <path d="M12 100 A88 88 0 0 0 188 100 Z" fill="var(--c255-lilac, #b07bf5)" />
    </svg>
  </div>
);

const TriangleShape = () => (
  <div className="banner-shape">
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M34 26 L34 176 L184 176 Z" fill="none" stroke="var(--c255-purple, #6c2bd9)" strokeWidth="2.5" />
      <circle cx="150" cy="58" r="30" fill="var(--c255-lilac, #b07bf5)" />
    </svg>
  </div>
);

/** 4 photos + 2 on-brand shapes = 6 slides (matches the theme's slidesPerView:6 rhythm). */
const bannerSlides: ({ type: "photo"; src: string; variant: string } | { type: "shape"; Shape: () => React.JSX.Element })[] = [
  { type: "photo", src: "/assets/img/innerpages/about-page-banner-img1.png", variant: "" },
  { type: "shape", Shape: HalfCircleShape },
  { type: "photo", src: "/assets/img/innerpages/about-page-banner-img2.png", variant: "two" },
  { type: "photo", src: "/assets/img/innerpages/about-page-banner-img3.png", variant: "three" },
  { type: "shape", Shape: TriangleShape },
  { type: "photo", src: "/assets/img/innerpages/about-page-banner-img4.png", variant: "two" },
];

const values = [
  { icon: "✦", title: "Innovation", text: "We continuously explore new technologies and approaches to help organizations stay ahead." },
  { icon: "◈", title: "Excellence", text: "High-quality solutions built with attention to detail, reliability and long-term value." },
  { icon: "∞", title: "Partnership", text: "We work closely with clients and become an extension of their team." },
  { icon: "⚙", title: "Simplicity", text: "Technology should be powerful but easy to understand and use. We remove complexity." },
  { icon: "↗", title: "Impact", text: "Every solution is designed to create meaningful results — not just complete a project." },
  { icon: "↻", title: "Continuous Growth", text: "Technology never stops evolving, and neither do we. We keep learning and improving." },
];
const valueVariant = ["", "two", "three", "two", "three", ""];

const philosophy = [
  { step: "Step-01", k: "We Simplify.", v: "We create digital solutions that make operations smoother, faster and easier to manage.", points: ["Clearer processes", "Less complexity", "Easy to manage"] },
  { step: "Step-02", k: "We Innovate.", v: "We help businesses embrace AI, automation, cloud and modern platforms — because they create value.", points: ["AI & automation", "Cloud platforms", "Modern tools"] },
  { step: "Step-03", k: "We Transform.", v: "We connect strategy, technology, design, automation and customer experience into complete ecosystems.", points: ["Strategy + technology", "Connected systems", "Better experiences"] },
  { step: "Step-04", k: "You Grow.", v: "When businesses operate efficiently and serve customers better, they create new opportunities for growth.", points: ["More efficiency", "Happier customers", "New opportunities"] },
];

const differentiators = [
  { title: "Full-Spectrum\nExpertise", points: ["Strategy & Consulting", "Software, AI & Automation", "Design, Brand & Growth"], note: "One partner across the whole journey — not just a single piece of the puzzle." },
  { title: "Real Business\nValue", points: ["Efficiency gains", "Better experiences", "Measurable results"], note: "We focus on outcomes that genuinely move your business forward." },
  { title: "Long-Term\nPartnership", points: ["Ongoing support", "Security & updates", "Continuous improvement"], note: "We stay with you well beyond launch, as your organization evolves." },
];

const team = [
  { name: "Strategy & Consulting", role: "Turning ambition into a clear digital roadmap.", img: "/assets/img/home4/team-img1.png" },
  { name: "Design & UX", role: "Simple, intuitive experiences people love to use.", img: "/assets/img/home4/team-img2.png" },
  { name: "Engineering", role: "Secure, scalable software built on modern tech.", img: "/assets/img/home4/team-img3.png" },
  { name: "AI & Automation", role: "Practical intelligence that makes teams productive.", img: "/assets/img/home4/team-img4.png" },
  { name: "Brand & Creative", role: "Identities that communicate trust and value.", img: "/assets/img/home4/team-img5.png" },
  { name: "Growth & Marketing", role: "Reaching, engaging and retaining your audience.", img: "/assets/img/home4/team-img6.png" },
];

const galleryImgs = [1, 2, 3, 4, 5, 6];
const floatingAvatars = [1, 2, 3, 4, 5, 6];

const iconStyle: React.CSSProperties = {
  width: 58,
  height: 58,
  borderRadius: 14,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 26,
  color: "#fff",
  background: "var(--c255-purple, #6c2bd9)",
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="Building the Future Through Technology" current="Company" />

      {/* Banner — image slider + intro */}
      <div className="about-page-banner-section mb-130">
        <div className="slider-area mb-70">
          <div className="swiper about-page-banner-slider">
            <div className="swiper-wrapper">
              {bannerSlides.map((slide, i) => (
                <div className="swiper-slide" key={i}>
                  {slide.type === "photo" ? (
                    <div className={`single-img${slide.variant ? ` ${slide.variant}` : ""}`}>
                      <img src={slide.src} alt="Code255" />
                    </div>
                  ) : (
                    <slide.Shape />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="banner-content-wrap">
          <div className="container">
            <div className="row gy-4 justify-content-between">
              <div className="col-xl-5 col-lg-6">
                <div className="title-area">
                  <h2>A Complete Transformation Approach.</h2>
                  <span>&ldquo; We believe in bespoke strategies, designed specifically for your business needs.&rdquo;</span>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6">
                <div className="banner-content">
                  <p>
                    {site.shortDesc} Unlike traditional technology companies that focus only on building individual
                    products, Code255 looks at the <span>bigger picture</span> — how you operate, how customers engage,
                    and where technology can create real growth.
                  </p>
                  <p>
                    We work closely with every client to understand their goals, challenges and opportunities, then
                    combine <span>strategy</span>, <span>design</span> and <span>technology</span> to deliver solutions
                    that are custom-fit to create measurable results.
                  </p>
                  <a href="/contact" className="primary-btn3 transparent three btn-hover">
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

      {/* Core Values */}
      <div className="home1-feature-section mb-130">
        <div className="container">
          <div className="feature-banner-area">
            <div className="banner-content wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
              <span>Our Core Values</span>
              <h2>What Guides Everything We Do</h2>
              <p>The principles behind every solution we design, build and deliver for our clients.</p>
            </div>
          </div>
          <div className="feature-card-area">
            <div className="row g-4">
              {values.map((v, i) => (
                <div key={v.title} className="col-lg-4 col-sm-6 wow animate fadeInDown" data-wow-delay={`${200 * (i + 1)}ms`} data-wow-duration="1500ms">
                  <div className={`feature-card ${valueVariant[i]}`}>
                    <div className="icon" style={iconStyle}>{v.icon}</div>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="home5-feature-section mb-130">
        <div className="container">
          <div className="row g-4 mb-50">
            <div className="col-lg-6 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
              <div className="about-area">
                <div className="c255-visual" style={{ height: "100%", minHeight: 360, borderRadius: 20, aspectRatio: "auto" }}>
                  <span>Real work, real results.</span>
                </div>
                <div className="content">
                  <h4>Our Work</h4>
                  <a href="/portfolio">View Our Projects<BtnArrow /></a>
                </div>
                <div className="counter-wrap">
                  <div className="counter-content">
                    <div className="number"><h2>7</h2><span>+</span></div>
                    <p>Projects Delivered</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-md-6 wow animate fadeInDown" data-wow-delay="400ms" data-wow-duration="1500ms">
              <div className="feature-card3 five magnetic-item">
                <FeatureVector />
                <div className="feature-content">
                  <h4>Our Vision</h4>
                  <p>To become Africa&rsquo;s leading Digital Transformation Partner — empowering every organization to operate smarter, connect better and create meaningful impact.</p>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-md-6 wow animate fadeInDown" data-wow-delay="600ms" data-wow-duration="1500ms">
              <div className="feature-card3 six magnetic-item">
                <FeatureVector />
                <div className="feature-content">
                  <h4>Our Mission</h4>
                  <p>To simplify business challenges and deliver customized digital solutions that improve efficiency, strengthen customer experiences and accelerate sustainable growth.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy — step slider */}
      <div className="home1-process-section mb-130">
        <div className="container">
          <div className="process-wrapper">
            <div className="row mb-50 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
              <div className="col-lg-12">
                <div className="section-title">
                  <span>Our Philosophy</span>
                  <h2>Simplify. Innovate. Transform. Grow.</h2>
                  <p>Four beliefs that guide how we turn technology into real business outcomes.</p>
                </div>
              </div>
            </div>
            <div className="process-slider-area">
              <svg className="line" width="1180" height="12" viewBox="0 0 1180 12" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 5L0 0.226497V11.7735L10 7V5ZM1170 7L1180 11.7735V0.226497L1170 5V7ZM9 7H1171V5H9V7Z" />
              </svg>
              <div className="row">
                <div className="col-lg-12">
                  <div className="swiper home1-process-slider">
                    <div className="swiper-wrapper">
                      {philosophy.map((p) => (
                        <div className="swiper-slide" key={p.k}>
                          <div className="process-card">
                            <div className="step-no-and-icon">
                              <span>{p.step} :</span>
                              <div className="icon"><i className="bi bi-check-lg"></i></div>
                            </div>
                            <div className="process-content">
                              <h5>{p.k}</h5>
                              <p>{p.v}</p>
                              <ul>
                                {p.points.map((pt) => (
                                  <li key={pt}><StepCheck />{pt}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="slider-btn-grp">
                <div className="slider-btn process-slider-prev">
                  <svg width="9" height="10" viewBox="0 0 9 10" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.85712 9.28577C7.14283 7.50005 3.5714 5.71434 1.42855 5.00005C3.5714 4.28577 6.78569 3.21434 7.85712 0.714339" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="slider-btn process-slider-next">
                  <svg width="9" height="10" viewBox="0 0 9 10" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.14288 9.28577C1.85717 7.50005 5.4286 5.71434 7.57145 5.00005C5.4286 4.28577 2.21431 3.21434 1.14288 0.714339" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What Sets Us Apart */}
      <div className="about-page-feature-section mb-130">
        <div className="container">
          <div className="row justify-content-center mb-70 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-xl-6 col-lg-8">
              <div className="section-title2">
                <div className="shape-and-title-area">
                  <svg width="88" height="64" viewBox="0 0 88 64" xmlns="http://www.w3.org/2000/svg">
                    <path d="M88 0V64H0L88 0Z" />
                    <path d="M60 8L10 44V8H60Z" />
                  </svg>
                  <h2>What Sets Us Apart.</h2>
                </div>
                <p>Why organizations choose Code255 as their digital transformation partner.</p>
              </div>
            </div>
          </div>
          <div className="row g-4 mb-50">
            {differentiators.map((d, i) => (
              <div key={d.title} className="col-lg-4 col-md-6 wow animate fadeInDown" data-wow-delay={`${200 * (i + 1)}ms`} data-wow-duration="1500ms">
                <div className="single-feature">
                  <h4>
                    {d.title.split("\n").map((line, idx) => (
                      <span key={idx}>{line}{idx === 0 ? <br /> : null}</span>
                    ))}
                  </h4>
                  <ul>
                    {d.points.map((pt) => (
                      <li key={pt}>+ {pt}</li>
                    ))}
                  </ul>
                  <p><SparkleIcon />{d.note}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="row justify-content-center wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-xl-8 col-lg-10">
              <div className="contact-btn-area two">
                <h6>To Make Sure We Provide the Best Service to Our Clients.</h6>
                <a href="/contact" className="primary-btn3 two btn-hover">
                  Start The Journey<BtnArrow /><span></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Team */}
      <div className="about-page-team-section mb-130">
        <div className="container">
          <div className="row align-items-lg-end mb-70">
            <div className="col-lg-4">
              <div className="result-area">
                <span>100%</span>
                <p>Commitment to Your Success.</p>
                <svg width="200" height="6" viewBox="0 0 200 6" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 2.5L0 0.113249V5.88675L5 3.5V2.5ZM195 3.5L200 5.88675V0.113249L195 2.5V3.5ZM4.5 3.5H195.5V2.5H4.5V3.5Z" />
                </svg>
              </div>
            </div>
            <div className="col-xl-5 col-lg-6">
              <div className="section-title three">
                <h2>One Multidisciplinary Team</h2>
                <p>Strategy, design, engineering, AI and growth — working together as one.</p>
              </div>
            </div>
          </div>
          <div className="team-slider-area mb-50">
            <div className="row">
              <div className="col-lg-12">
                <div className="swiper about-page-team-slider">
                  <div className="swiper-wrapper">
                    {team.map((m) => (
                      <div className="swiper-slide" key={m.name}>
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
            </div>
            <div className="slider-btn-grp two">
              <div className="slider-btn about-page-team-slider-prev">
                <svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.9999 13.0009C9.99994 10.5009 4.99994 8.00092 1.99994 7.00092C4.99994 6.00092 9.49994 4.50092 10.9999 1.00092" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="slider-btn about-page-team-slider-next">
                <svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 13.0009C4 10.5009 9 8.00092 12 7.00092C9 6.00092 4.5 4.50092 3 1.00092" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
          <div className="row justify-content-center wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-lg-12 d-flex justify-content-center">
              <a href="/contact" className="primary-btn3 two btn-hover">
                Join Our Team<BtnArrow /><span></span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Collective of Creative Thinkers — gallery */}
      <div className="about-page-gallery-section mb-130">
        <div className="container">
          <div className="row mb-70">
            <div className="col-lg-12">
              <div className="section-title-wrap">
                <img src="/assets/img/innerpages/about-gallery-title-img.gif" alt="" />
                <div className="section-title three white">
                  <h2>Collective of Creative Thinkers.</h2>
                  <p>We are a collective of creative thinkers, engineers and strategic innovators — driven by a shared passion for helping organizations thrive.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="gallery-img-wrap">
            <div className="row g-2">
              <div className="col-lg-4 col-md-6">
                <div className="row g-2">
                  <div className="col-md-12 d-md-flex justify-content-md-end">
                    <img src={`/assets/img/innerpages/about-page-gallery-img${galleryImgs[0]}.jpg`} alt="" />
                  </div>
                  <div className="col-md-12 d-md-flex justify-content-md-end">
                    <img src={`/assets/img/innerpages/about-page-gallery-img${galleryImgs[1]}.jpg`} alt="" />
                  </div>
                  <div className="col-md-12 d-lg-flex d-none align-items-center justify-content-md-end gap-5">
                    <div className="vector">
                      <svg width="88" height="64" viewBox="0 0 88 64" xmlns="http://www.w3.org/2000/svg">
                        <path d="M88 0.00195312V64.002H0L88 0.00195312Z" />
                        <path d="M60 8.00195L10 44.002V8.00195H60Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="row g-2">
                  <div className="col-md-12 d-md-flex justify-content-md-end">
                    <img src={`/assets/img/innerpages/about-page-gallery-img${galleryImgs[2]}.jpg`} alt="" />
                  </div>
                  <div className="col-md-12 d-md-flex justify-content-md-end">
                    <img src={`/assets/img/innerpages/about-page-gallery-img${galleryImgs[3]}.jpg`} alt="" />
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="row g-2">
                  <div className="col-md-12 d-lg-flex d-none align-items-center gap-5">
                    <div className="vector two">
                      <svg width="88" height="88" viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg">
                        <g>
                          <path d="M0 0.00195312L88 88.0019H0V0.00195312Z" />
                          <circle cx="54.12" cy="17.4553" r="17.4533" />
                        </g>
                      </svg>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <img src={`/assets/img/innerpages/about-page-gallery-img${galleryImgs[4]}.jpg`} alt="" />
                  </div>
                  <div className="col-md-12 d-lg-block d-none">
                    <img src={`/assets/img/innerpages/about-page-gallery-img${galleryImgs[5]}.jpg`} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials — They Love Us */}
      <div className="about-page-testimonial-section mb-130">
        <div className="container">
          <div className="row justify-content-center mb-70 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="col-lg-6 text-center">
              <div className="section-title three">
                <h2>They Love Us</h2>
                <p>Real words from the organizations we&rsquo;ve partnered with across Africa and beyond.</p>
              </div>
            </div>
          </div>
          <div className="testimonial-wrap">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div className="testimonial-slider-area">
                  <div className="swiper home1-testimonial-slider">
                    <div className="swiper-wrapper">
                      {testimonials.map((t, i) => (
                        <div className="swiper-slide" key={t.name}>
                          <div className="testimonial-card two">
                            <div className="testimonial-content">
                              <p>{t.quote}</p>
                            </div>
                            <div className="author-area">
                              <div className="author-img">
                                <img src={`/assets/img/innerpages/about-page-testmonial-img${(i % 6) + 1}.png`} alt={t.name} />
                              </div>
                              <div className="author-content">
                                <h5>{t.name}</h5>
                                <span>{t.role}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="slider-btn-grp">
                    <div className="slider-btn testimonial-slider-prev">
                      <svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.9999 13.0009C9.99994 10.5009 4.99994 8.00092 1.99994 7.00092C4.99994 6.00092 9.49994 4.50092 10.9999 1.00092" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="slider-btn testimonial-slider-next">
                      <svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 13.0009C4 10.5009 9 8.00092 12 7.00092C9 6.00092 4.5 4.50092 3 1.00092" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                </div>
                <ul className="img-list">
                  {floatingAvatars.map((n) => (
                    <li className="single-img" key={n}>
                      <img src={`/assets/img/innerpages/about-page-testmonial-img${n}.png`} alt="" />
                    </li>
                  ))}
                </ul>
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

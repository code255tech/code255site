"use client";

import { usePathname } from "next/navigation";
import { articles, industries, products, services } from "@/lib/site";

const Arrow = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const DotIcon = () => (
  <svg width="17" height="12" viewBox="0 0 17 12" xmlns="http://www.w3.org/2000/svg">
    <circle cx="6" cy="6" r="5.5" />
    <circle cx="11" cy="6" r="5.5" />
  </svg>
);

function BrandLogo({ className, src }: { className: string; src: string }) {
  return (
    <a href="/" className={className}>
      <img alt="Code255" className="img-fluid c255-logo" src={src} />
    </a>
  );
}

const resourceLinks = [
  { label: "News & Insight", href: "/insights" },
  { label: "Case Study", href: "/projects" },
  { label: "Webinars & Events", href: "/contact" },
  { label: "Documentation", href: "/contact" },
];

const CornerArrow = () => (
  <svg width="19" height="14" viewBox="0 0 19 14" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.5 1C1.5 0.723858 1.27614 0.5 1 0.5C0.723858 0.5 0.5 0.723858 0.5 1H1.5ZM19 11L14 8.11325V13.8868L19 11ZM0.5 1V6H1.5V1H0.5ZM6 11.5H14.5V10.5H6V11.5ZM0.5 6C0.5 9.03757 2.96243 11.5 6 11.5V10.5C3.51472 10.5 1.5 8.48528 1.5 6H0.5Z" />
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="header-area style-3 position-absolute">
      <div className="container-fluid d-flex flex-nowrap align-items-center justify-content-between">
        <div className="company-logo">
          <BrandLogo className="logo-dark" src="/assets/img/code255/logo-purple.svg" />
          <BrandLogo className="logo-light" src="/assets/img/code255/logo-light.svg" />
        </div>

        <div className="menu-wrap">
          <div className="main-menu">
            <div className="mobile-logo-area d-lg-none d-flex align-items-center justify-content-between">
              <a href="/" className="mobile-logo-wrap">
                <img alt="Code255" className="img-fluid c255-logo light" src="/assets/img/code255/logo-purple.svg" />
                <img alt="Code255" className="img-fluid c255-logo dark" src="/assets/img/code255/logo-light.svg" />
              </a>
              <div className="menu-close-btn">
                <i className="bi bi-x"></i>
              </div>
            </div>

            <ul className="menu-list">
              <li className={isActive("/") ? "active" : ""}>
                <a href="/">Home</a>
              </li>

              {/* Solutions mega-menu */}
              <li className={`menu-item-has-children position-inherit ${isActive("/services") ? "active" : ""}`}>
                <a href="/services" className="drop-down">Solutions</a>
                <i className="bi bi-plus dropdown-icon"></i>
                <div className="mega-menu2">
                  <div className="container">
                    <div className="row align-items-lg-end justify-content-between">
                      <div className="col-xl-8 col-lg-8">
                        <div className="title-area">
                          <h2>Challenges We Tackle</h2>
                          <div className="icon">
                            <Arrow />
                          </div>
                        </div>
                        <ul className="menu-row">
                          <li className="menu-single-item">
                            <div className="menu-title">
                              <h6>
                                <DotIcon />
                                Smart Solutions
                              </h6>
                            </div>
                            <ul>
                              {services.slice(0, 6).map((s) => (
                                <li key={s.slug}>
                                  <a href={`/services/${s.slug}`}>
                                    <span className="c255-menu-ic">{s.icon}</span>
                                    {s.title}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </li>
                          <li className="menu-single-item">
                            <div className="menu-title">
                              <h6>
                                <DotIcon />
                                More Capabilities
                              </h6>
                            </div>
                            <ul>
                              {services.slice(6).map((s) => (
                                <li key={s.slug}>
                                  <a href={`/services/${s.slug}`}>
                                    <span className="c255-menu-ic">{s.icon}</span>
                                    {s.title}
                                  </a>
                                </li>
                              ))}
                              <li>
                                <a href="/services" className="all-btn">
                                  View All Services
                                  <Arrow />
                                </a>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </div>
                      <div className="col-lg-4">
                        <div className="solution-menu-banner">
                          <div className="banner-content">
                            <h3>We build technology that makes businesses better.</h3>
                            <div className="c255-menu-btns">
                              <a href="/contact" className="primary-btn1">
                                <span>
                                  Let&rsquo;s Talk
                                  <Arrow />
                                </span>
                                <span>
                                  Let&rsquo;s Talk
                                  <Arrow />
                                </span>
                              </a>
                              <a href="/industries" className="c255-menu-outline-btn">
                                View All Industries
                                <Arrow />
                              </a>
                            </div>
                          </div>
                          <div className="c255-menu-industries">
                            <h6>Industries We Serve</h6>
                            <ul>
                              {industries.slice(0, 6).map((ind) => (
                                <li key={ind.slug}>
                                  <a href={`/industries/${ind.slug}`}>{ind.name}</a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>

              {/* Company dropdown (Products nested inside) */}
              <li className={`menu-item-has-children ${isActive("/about") || isActive("/team") || isActive("/faq") || isActive("/products") ? "active" : ""}`}>
                <a href="/about" className="drop-down">Company</a>
                <i className="bi bi-plus dropdown-icon"></i>
                <ul className="sub-menu">
                  <li><a href="/about">About Us</a></li>
                  <li><a href="/team">Our Team</a></li>
                  <li className="menu-item-has-children">
                    <a href="/products">Our Products</a>
                    <i className="d-lg-flex d-none bi-caret-right-fill dropdown-icon"></i>
                    <i className="d-lg-none d-flex bi bi-plus dropdown-icon"></i>
                    <ul className="sub-menu">
                      {products.map((p) => (
                        <li key={p.slug}>
                          <a href={`/products/${p.slug}`}>{p.name}</a>
                        </li>
                      ))}
                      <li><a href="/products" className="c255-submenu-all">All Products</a></li>
                    </ul>
                  </li>
                  <li><a href="/faq">FAQ</a></li>
                  <li><a href="/contact">Contact Us</a></li>
                </ul>
              </li>

              {/* Our Work — single link */}
              <li className={isActive("/portfolio") ? "active" : ""}>
                <a href="/portfolio">Our Work</a>
              </li>

              {/* Resources mega-menu */}
              <li className={`menu-item-has-children position-inherit ${isActive("/insights") ? "active" : ""}`}>
                <a href="/insights" className="drop-down">Resources</a>
                <i className="bi bi-plus dropdown-icon"></i>
                <div className="mega-menu2 two">
                  <div className="container">
                    <div className="title-area d-lg-flex d-none">
                      <h2>Innovative Thinking</h2>
                      <div className="icon">
                        <Arrow />
                      </div>
                    </div>
                    <div className="row align-items-lg-start justify-content-between">
                      <div className="col-xl-6 col-lg-7 d-lg-block d-none">
                        <div className="row">
                          {articles.slice(0, 2).map((a) => (
                            <div className="col-lg-6" key={a.title}>
                              <div className="menu-blog-card">
                                <a href="/insights" className="blog-img">
                                  <img src={a.image} alt={a.title} />
                                </a>
                                <div className="blog-content">
                                  <ul className="blog-meta">
                                    <li>
                                      <a href="/insights">{a.category}</a>
                                    </li>
                                    <li className="blog-date">
                                      <a href="/insights">{a.date}</a>
                                    </li>
                                  </ul>
                                  <h5>
                                    <a href="/insights">{a.title}</a>
                                  </h5>
                                  <a href="/insights" className="read-more-btn">
                                    Read More
                                    <Arrow />
                                  </a>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <ul className="menu-row">
                          <li className="menu-single-item">
                            <div className="menu-title">
                              <h6>
                                <DotIcon />
                                Innovative Case
                              </h6>
                            </div>
                            <ul>
                              {resourceLinks.map((r) => (
                                <li key={r.label}>
                                  <a href={r.href}>
                                    <span>
                                      <CornerArrow />
                                      {r.label}
                                    </span>
                                    <div className="arrow">
                                      <svg width="7" height="9" viewBox="0 0 7 9" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0 7.29015V1.70985C0 0.945021 0.823658 0.463308 1.49026 0.838272L6.45053 3.62842C7.13018 4.01073 7.13018 4.98927 6.45053 5.37158L1.49026 8.16173C0.823657 8.53669 0 8.05498 0 7.29015Z" />
                                      </svg>
                                    </div>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            <div className="btn-and-contact-area d-lg-none d-block">
              <a href="/contact" className="primary-btn3 btn-hover">
                Let&rsquo;s Talk
                <Arrow />
                <span></span>
              </a>
            </div>
          </div>
        </div>

        <div className="nav-right">
          <div className="right-sidebar-button">
            <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
              <g>
                <path d="M4.61426 0.138589C3.82642 -0.0461965 3.00651 -0.0461965 2.21867 0.138589C1.7127 0.257268 1.2499 0.514858 0.88241 0.882348C0.514919 1.24984 0.257329 1.71263 0.13865 2.21861C-0.0461354 3.00645 -0.0461354 3.82636 0.13865 4.6142C0.257329 5.12017 0.514919 5.58297 0.88241 5.95046C1.2499 6.31795 1.7127 6.57554 2.21867 6.69422C3.00651 6.87904 3.82642 6.87904 4.61426 6.69422C5.12024 6.57554 5.58303 6.31795 5.95052 5.95046C6.31801 5.58297 6.5756 5.12017 6.69428 4.6142C6.8791 3.82636 6.8791 3.00645 6.69428 2.21861C6.5756 1.71263 6.31801 1.24984 5.95052 0.882348C5.58303 0.514858 5.12024 0.257268 4.61426 0.138589ZM4.61426 9.3058C3.82642 9.12099 3.00651 9.12099 2.21867 9.3058C1.7127 9.42448 1.2499 9.68207 0.88241 10.0496C0.514919 10.4171 0.257329 10.8798 0.13865 11.3858C-0.0461354 12.1737 -0.0461354 12.9936 0.13865 13.7814C0.257329 14.2874 0.514919 14.7502 0.88241 15.1177C1.2499 15.4852 1.7127 15.7428 2.21867 15.8614C3.00651 16.0462 3.82642 16.0462 4.61426 15.8614C5.12024 15.7428 5.58303 15.4852 5.95052 15.1177C6.31801 14.7502 6.5756 14.2874 6.69428 13.7814C6.8791 12.9936 6.8791 12.1737 6.69428 11.3858C6.5756 10.8798 6.31801 10.4171 5.95052 10.0496C5.58303 9.68207 5.12024 9.42448 4.61426 9.3058ZM13.7815 0.138589C12.9936 -0.0461965 12.1737 -0.0461965 11.3859 0.138589C10.8799 0.257268 10.4171 0.514858 10.0496 0.882348C9.68213 1.24984 9.42454 1.71263 9.30587 2.21861C9.12105 3.00645 9.12105 3.82636 9.30587 4.6142C9.42454 5.12017 9.68213 5.58297 10.0496 5.95046C10.4171 6.31795 10.8799 6.57554 11.3859 6.69422C12.1737 6.87904 12.9936 6.87904 13.7815 6.69422C14.2875 6.57554 14.7502 6.31795 15.1177 5.95046C15.4852 5.58297 15.7428 5.12017 15.8615 4.6142C16.0462 3.82635 16.0462 3.00645 15.8615 2.21861C15.7428 1.71263 15.4852 1.24984 15.1177 0.882348C14.7502 0.514858 14.2875 0.257268 13.7815 0.138589ZM13.7815 9.3058C12.9936 9.12099 12.1737 9.12099 11.3859 9.3058C10.8799 9.42448 10.4171 9.68207 10.0496 10.0496C9.68213 10.4171 9.42454 10.8798 9.30587 11.3858C9.12105 12.1737 9.12105 12.9936 9.30587 13.7814C9.42454 14.2874 9.68213 14.7502 10.0496 15.1177C10.4171 15.4852 10.8799 15.7428 11.3859 15.8614C12.1737 16.0462 12.9936 16.0462 13.7815 15.8614C14.2875 15.7428 14.7502 15.4852 15.1177 15.1177C15.4852 14.7502 15.7428 14.2874 15.8615 13.7814C16.0462 12.9936 16.0462 12.1737 15.8615 11.3858C15.7428 10.8798 15.4852 10.4171 15.1177 10.0496C14.7502 9.68207 14.2875 9.42448 13.7815 9.3058Z" />
              </g>
            </svg>
          </div>
          <a href="/contact" className="primary-btn3 btn-hover d-lg-flex d-none">
            Let&rsquo;s Talk
            <Arrow />
            <span></span>
          </a>
          <div className="sidebar-button mobile-menu-btn">
            <svg width="20" height="18" viewBox="0 0 20 18" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.29445 2.8421H10.5237C11.2389 2.8421 11.8182 2.2062 11.8182 1.42105C11.8182 0.635903 11.2389 0 10.5237 0H1.29445C0.579249 0 0 0.635903 0 1.42105C0 2.2062 0.579249 2.8421 1.29445 2.8421Z"></path>
              <path d="M1.23002 10.421H18.77C19.4496 10.421 20 9.78506 20 8.99991C20 8.21476 19.4496 7.57886 18.77 7.57886H1.23002C0.550421 7.57886 0 8.21476 0 8.99991C0 9.78506 0.550421 10.421 1.23002 10.421Z"></path>
              <path d="M18.8052 15.1579H10.2858C9.62563 15.1579 9.09094 15.7938 9.09094 16.5789C9.09094 17.3641 9.62563 18 10.2858 18H18.8052C19.4653 18 20 17.3641 20 16.5789C20 15.7938 19.4653 15.1579 18.8052 15.1579Z"></path>
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}

import { site } from "@/lib/site";

const Arrow = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer-section style-3">
      <div className="container">
        <div className="footer-menu-wrap">
          <div className="row">
            <div className="col-lg-3">
              <div className="company-logo-and-location-area">
                <div className="company-logo-area">
                  <img alt="Code255" className="c255-logo footer-logo" src="/assets/img/code255/logo-light.svg" />
                  <a href="/assets/code255-company-profile.pdf" className="file-download-btn" download>
                    <div className="icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.6758 2.80469H13.3242V11.0102H17.0039L12 17.5609L6.99609 11.0102H10.6758V2.80469Z" />
                        <path d="M20.9297 17.2117V19.9609C20.9297 20.1132 20.939 20.2726 20.9203 20.425C20.9297 20.3617 20.9367 20.3007 20.9461 20.2375C20.9344 20.3101 20.9156 20.3804 20.8875 20.4507L20.9578 20.282C20.9367 20.3289 20.9133 20.3757 20.8875 20.4203C20.843 20.4882 20.8031 20.4836 20.925 20.3781C20.9062 20.3945 20.8898 20.4156 20.8734 20.4343C20.8664 20.4414 20.8195 20.4882 20.8172 20.4859C20.8125 20.4836 20.9859 20.3734 20.8734 20.439C20.8242 20.4695 20.7773 20.4953 20.7234 20.5187L20.8922 20.4484C20.8219 20.4765 20.7539 20.4953 20.6789 20.507C20.7422 20.4976 20.8031 20.4906 20.8664 20.4812C20.6789 20.5047 20.482 20.4906 20.2945 20.4906H3.2906C3.23904 20.4906 3.18982 20.4882 3.13826 20.4812C3.20154 20.4906 3.26248 20.4976 3.32576 20.507C3.2531 20.4953 3.18279 20.4765 3.11248 20.4484L3.28123 20.5187C3.23435 20.4976 3.18748 20.4742 3.14295 20.4484C3.07498 20.4039 3.07967 20.364 3.18514 20.4859C3.16873 20.4672 3.14764 20.4507 3.12889 20.4343C3.12185 20.4273 3.07498 20.3804 3.07732 20.3781C3.07967 20.3734 3.18982 20.5468 3.1242 20.4343C3.09373 20.3851 3.06795 20.3382 3.04451 20.2843L3.11482 20.4531C3.0867 20.3828 3.06795 20.3148 3.05623 20.2398C3.0656 20.3031 3.07264 20.364 3.08201 20.4273C3.0656 20.2984 3.07264 20.1648 3.07264 20.0359V17.2164C3.07264 16.8484 2.7492 16.4968 2.36951 16.5132C1.98748 16.5297 1.66639 16.8226 1.66639 17.2164V19.9726C1.66639 20.0804 1.66404 20.1906 1.66639 20.2984C1.6781 20.9875 2.10232 21.564 2.73982 21.8078C2.96951 21.8968 3.20857 21.9015 3.44998 21.9015H20.7117C21.6047 21.8992 22.3289 21.1937 22.343 20.2984C22.357 19.3703 22.343 18.4422 22.343 17.514V17.2164C22.343 16.8484 22.0195 16.4968 21.6398 16.5132C21.2508 16.525 20.9297 16.8179 20.9297 17.2117Z" />
                      </svg>
                    </div>
                    Company Profile
                  </a>
                </div>
                <ul className="location-list">
                  <li>
                    <span>Location</span>
                    <a href="#">{site.location}</a>
                  </li>
                  <li>
                    <span>Call / WhatsApp</span>
                    <a href={site.whatsapp}>{site.phone}</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="footer-contact-wrap">
                <div className="title-and-contact">
                  <div className="title-area">
                    <h2>We Simplify. We Innovate. We Transform. You Grow.</h2>
                  </div>
                  <ul className="contact-list">
                    <li className="single-contact">
                      <div className="icon">
                        <img src="/assets/img/home1/icon/contact-mail-icon.svg" alt="" />
                      </div>
                      <div className="content">
                        <span>Send Us Mail</span>
                        <a href={`mailto:${site.email}`}>{site.email}</a>
                      </div>
                    </li>
                  </ul>
                </div>
                <a href="/contact" className="primary-btn1 transparent">
                  <span>
                    Start The Journey
                    <Arrow />
                  </span>
                  <span>
                    Start The Journey
                    <Arrow />
                  </span>
                </a>
              </div>
              <div className="footer-menu">
                <div className="row gy-5">
                  <div className="col-lg-3 col-md-3 col-sm-6">
                    <div className="footer-widget">
                      <div className="widget-title">
                        <h3>Company</h3>
                      </div>
                      <ul className="widget-list">
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/services">Services</a></li>
                        <li><a href="/products">Products</a></li>
                        <li><a href="/projects">Projects</a></li>
                        <li><a href="/contact">Contact Us</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4 col-sm-6 d-flex justify-content-lg-center">
                    <div className="footer-widget">
                      <div className="widget-title">
                        <h3>Industries</h3>
                      </div>
                      <ul className="widget-list">
                        <li><a href="/industries">Education</a></li>
                        <li><a href="/industries">Healthcare</a></li>
                        <li><a href="/industries">Hospitality & Tourism</a></li>
                        <li><a href="/industries">Real Estate</a></li>
                        <li><a href="/industries">Startups & SMEs</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-5 col-md-5 d-flex justify-content-lg-end">
                    <div className="newsletter-area">
                      <h3>Newsletter</h3>
                      <form className="newsletter-form" action="#">
                        <input type="email" placeholder="Email" />
                        <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                          <path d="M17.9597 0.771505C18.0006 0.669287 18.0107 0.557308 17.9885 0.449451C17.9664 0.341594 17.9131 0.242601 17.8353 0.164747C17.7574 0.0868923 17.6584 0.033599 17.5506 0.0114739C17.4427 -0.0106512 17.3307 -0.000635146 17.2285 0.0402804L0.863689 6.58643H0.862564L0.354081 6.78892C0.257774 6.82734 0.173959 6.89163 0.111895 6.97469C0.0498308 7.05775 0.0119333 7.15635 0.00238854 7.25959C-0.00715624 7.36284 0.0120231 7.46671 0.0578081 7.55974C0.103593 7.65278 0.174202 7.73134 0.261834 7.78676L0.723068 8.07925L0.724193 8.0815L6.34337 11.6566L9.9185 17.2758L9.92075 17.2781L10.2132 17.7393C10.2688 17.8266 10.3474 17.8968 10.4404 17.9423C10.5334 17.9878 10.6371 18.0068 10.7401 17.9972C10.8432 17.9875 10.9416 17.9496 11.0245 17.8876C11.1073 17.8257 11.1715 17.742 11.21 17.6459L17.9597 0.771505ZM15.8977 2.89768L7.46721 11.3281L7.22534 10.9479C7.18103 10.8781 7.12188 10.819 7.0521 10.7747L6.67186 10.5328L15.1023 2.10233L16.4275 1.57248L15.8988 2.89768H15.8977Z" />
                        </svg>
                      </form>
                      <div className="social-area">
                        <h5>Let&rsquo;s Connect</h5>
                        <ul className="social-list">
                          <li><a href={site.whatsapp}><i className="bx bxl-whatsapp"></i></a></li>
                          <li><a href={site.instagram}><i className="bx bxl-instagram-alt"></i></a></li>
                          <li><a href={`mailto:${site.email}`}><i className="bx bx-envelope"></i></a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="copyright-and-social-area">
            <p>
              Copyright {new Date().getFullYear()} <a href="/">Code255</a> | All Rights Reserved.
            </p>
            <div className="terms-condition">
              <p>
                {site.role} &mdash; <a href="/contact">Let&rsquo;s Transform Together</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

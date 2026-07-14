import { site } from "@/lib/site";

export default function RightSidebar() {
  return (
    <div className="right-sidebar-menu">
      <div className="sidebar-logo-area d-flex justify-content-between align-items-center">
        <div className="sidebar-logo-wrap">
          <a href="/">
            <img alt="Code255" src="/assets/img/code255/logo-purple.svg" className="light c255-logo" />
            <img alt="Code255" src="/assets/img/code255/logo-light.svg" className="dark c255-logo" />
          </a>
        </div>
        <div className="right-sidebar-close-btn">
          <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M14.6694 3.0106C14.8839 2.78848 15.0026 2.49099 15 2.18219C14.9973 1.8734 14.8734 1.57801 14.6551 1.35966C14.4367 1.1413 14.1413 1.01744 13.8325 1.01475C13.5237 1.01207 13.2262 1.13078 13.0041 1.34531L8.00706 6.34236L3.01119 1.34531C2.90184 1.23589 2.77202 1.14907 2.62912 1.08983C2.48623 1.03058 2.33306 1.00005 2.17837 1C2.02368 0.999945 1.87049 1.03036 1.72756 1.08951C1.58462 1.14865 1.45473 1.23538 1.34531 1.34472C1.23589 1.45407 1.14907 1.58389 1.08983 1.72679C1.03058 1.86968 1.00005 2.02285 1 2.17754C0.999945 2.33223 1.03036 2.48542 1.08951 2.62835C1.14865 2.77129 1.23538 2.90118 1.34472 3.0106L6.34177 8.00765L1.34472 13.0047C1.12389 13.2257 0.99989 13.5253 1 13.8378C1.00011 14.1502 1.12432 14.4497 1.34531 14.6706C1.5663 14.8914 1.86596 15.0154 2.17837 15.0153C2.49078 15.0152 2.79036 14.891 3.01119 14.67L8.00706 9.67294L13.0041 14.67C13.2262 14.8845 13.5237 15.0032 13.8325 15.0005C14.1413 14.9979 14.4367 14.874 14.6551 14.6556C14.8734 14.4373 14.9973 14.1419 15 13.8331C15.0026 13.5243 14.8839 13.2268 14.6694 13.0047L9.67235 8.00765L14.6694 3.0106Z"
            />
          </svg>
        </div>
      </div>
      <div className="sidebar-content-wrap">
        <div className="sidebar-content">
          <h3>We Simplify. We Innovate. We Transform. You Grow.</h3>
          <div className="address-area">
            <h5>{site.role}</h5>
            <a href="#">{site.location}</a>
          </div>
          <ul className="contact-area">
            <li className="single-contact">
              <div className="icon">
                <img src="/assets/img/home1/icon/contact-mail-icon.svg" alt="" />
              </div>
              <div className="content">
                <span>Send Us Mail</span>
                <h6>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </h6>
              </div>
            </li>
            <li className="single-contact">
              <div className="icon">
                <img src="/assets/img/home1/icon/contact-call-icon.svg" alt="" />
              </div>
              <div className="content">
                <span>Call / WhatsApp</span>
                <h6>
                  <a href={site.whatsapp}>{site.phone}</a>
                </h6>
              </div>
            </li>
          </ul>
        </div>
        <div className="sidebar-bottom-area">
          <div className="subscribe-area">
            <h5>Subscribe To Get Updates.</h5>
            <form className="subscribe-form-wrap" action="#">
              <div className="subscribe-form">
                <input type="email" placeholder="Enter Email" />
                <button type="submit">
                  <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.9647 0.685806C16.0011 0.594942 16.01 0.495402 15.9904 0.399526C15.9707 0.303649 15.9233 0.215653 15.8541 0.146447C15.7849 0.0772403 15.6969 0.0298668 15.601 0.0101994C15.5052 -0.0094681 15.4056 -0.000564594 15.3147 0.0358061L0.76775 5.85481H0.76675L0.31475 6.03481C0.22914 6.06895 0.154635 6.1261 0.0994654 6.19994C0.0442956 6.27377 0.0106078 6.36142 0.00212322 6.4532C-0.00636132 6.54497 0.0106876 6.63731 0.0513867 6.72001C0.0920859 6.8027 0.154851 6.87254 0.23275 6.92181L0.64275 7.18181L0.64375 7.18381L5.63875 10.3618L8.81675 15.3568L8.81875 15.3588L9.07875 15.7688C9.12817 15.8464 9.19805 15.9089 9.28068 15.9493C9.36332 15.9897 9.45551 16.0066 9.54711 15.998C9.63871 15.9894 9.72617 15.9558 9.79985 15.9007C9.87354 15.8456 9.9306 15.7712 9.96475 15.6858L15.9647 0.685806ZM14.1317 2.57581L6.63775 10.0698L6.42275 9.73181C6.38336 9.66978 6.33078 9.6172 6.26875 9.57781L5.93075 9.36281L13.4247 1.86881L14.6027 1.39781L14.1327 2.57581H14.1317Z" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
          <ul className="social-list">
            <li><a href={site.whatsapp}><i className="bx bxl-whatsapp"></i></a></li>
            <li><a href={site.instagram}><i className="bx bxl-instagram-alt"></i></a></li>
            <li><a href={`mailto:${site.email}`}><i className="bx bx-envelope"></i></a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import ContactForm from "../components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Partner with Code255. Contact us by email, phone or WhatsApp to start your digital transformation journey.",
};

const locations = [
  { name: "Dar es Salaam", address: "12 Samora Avenue, Ilala, Dar es Salaam, Tanzania", variant: "" },
  { name: "Arusha", address: "45 Sokoine Road, Kaloleni, Arusha, Tanzania", variant: "two" },
  { name: "Zanzibar", address: "8 Kenyatta Road, Stone Town, Zanzibar, Tanzania", variant: "three" },
];

export default function ContactPage() {
  return (
    <>
      <Breadcrumb title="Let's Build Something Great" current="Contact Us" />

      {/* Location cards */}
      <div className="contact-page-top mb-80">
        <div className="container">
          <div className="row g-4">
            {locations.map((loc, i) => (
              <div
                key={loc.name}
                className={`col-lg-4 col-md-6 wow animate ${i === 0 ? "fadeInLeft" : i === 1 ? "fadeInUp" : "fadeInRight"}`}
                data-wow-delay="200ms"
                data-wow-duration="1500ms"
              >
                <div className={`single-contact ${loc.variant}`}>
                  <h4>{loc.name}</h4>
                  <a href={`https://www.google.com/maps/search/${encodeURIComponent(loc.name + ", Tanzania")}`}>
                    {loc.address}
                  </a>
                  <ul className="contact-list">
                    <li>
                      <div className="icon">
                        <img src="/assets/img/home1/icon/contact-call-icon.svg" alt="" />
                      </div>
                      <div className="content">
                        <span>Call 24/7 Hours</span>
                        <h6><a href={`tel:+${site.phoneRaw}`}>{site.phone}</a></h6>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <img src="/assets/img/home1/icon/contact-mail-icon.svg" alt="" />
                      </div>
                      <div className="content">
                        <span>Send Us Mail</span>
                        <h6><a href={`mailto:${site.email}`}>{site.email}</a></h6>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact form */}
      <div className="contact-form-area mb-130">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      {/* Map — Dar es Salaam */}
      <div className="contact-map-section">
        <iframe
          title="Code255 location — Dar es Salaam, Tanzania"
          src="https://www.google.com/maps?q=Dar%20es%20Salaam%2C%20Tanzania&z=12&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        ></iframe>
      </div>

      {/* Scroll-text */}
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

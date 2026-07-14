import type { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RightSidebar from "./components/RightSidebar";
import Scripts from "./components/Scripts";
import "./globals.css";
import { site } from "@/lib/site";

const CSS = [
  "/assets/css/bootstrap.min.css",
  "/assets/css/bootstrap-icons.css",
  "/assets/css/animate.min.css",
  "/assets/css/swiper-bundle.min.css",
  "/assets/css/boxicons.min.css",
  "/assets/css/style.css",
];

export const metadata: Metadata = {
  metadataBase: new URL(site.websiteUrl),
  title: {
    default: "Code255 — Digital Transformation Partner",
    template: "%s | Code255",
  },
  description: site.shortDesc,
  keywords: [
    "Code255",
    "digital transformation",
    "software development",
    "AI solutions",
    "web development",
    "SKANI",
    "255 Virtual Tours",
    "Tanzania",
    "Africa",
  ],
  openGraph: {
    title: "Code255 — Digital Transformation Partner",
    description: site.shortDesc,
    url: site.websiteUrl,
    siteName: "Code255",
    type: "website",
  },
  icons: { icon: "/assets/img/code255/icon.svg" },
};

// Applies the saved theme before paint to avoid a flash of the wrong theme.
const noFlashTheme = `(function(){try{if(localStorage.getItem('mortar_theme')==='dark'){document.body.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body className="tt-magic-cursor digital-agency" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: noFlashTheme }} />

        {/* Magic cursor */}
        <div id="magic-cursor">
          <div id="ball"></div>
        </div>

        <RightSidebar />

        {/* Light / Dark switch */}
        <div className="tt-style-switch index-dark">
          <i className="bi bi-brightness-low-fill"></i>
        </div>

        {/* Back to top */}
        <div className="progress-wrap">
          <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
            <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
          </svg>
        </div>

        <Header />
        <main>{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}

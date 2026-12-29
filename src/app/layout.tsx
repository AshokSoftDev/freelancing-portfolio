import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "lenis/dist/lenis.css";
import "@/styles/globals.css";
import "@/styles/responsive.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MotionRoot from "@/components/motion/MotionRoot";

import { site } from "@/lib/seo";
export const metadata = {
  robots: { index: !!site, follow: !!site },
  authors: [{ name: "Ashok Subramanian" }],
};
const themeScript =
  "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <noscript>
          <nav className="wrap flex flex-wrap gap-5 lg:hidden">
            <a href="/services">Services</a>
            <a href="/work">Work</a>
            <a href="/about">About</a>
            <a href="/insights">Insights</a>
          </nav>
        </noscript>
        <MotionRoot />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

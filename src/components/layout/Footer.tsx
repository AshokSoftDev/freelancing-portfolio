import Link from "next/link";
import { Socials, Action } from "@/components/ui/Elements";
export default function Footer() {
  return (
    <footer className="wrap">
      <div className="footer-invite" data-reveal>
        <h2>
          Have a project <span className="gradient">in mind?</span>
        </h2>
        <Action href="/contact">Let’s Talk</Action>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} Ashok Subramanian</span>
        <Link href="/privacy">Privacy</Link>
        <Socials />
        <a href="#top" className="back-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

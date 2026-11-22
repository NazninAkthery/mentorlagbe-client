import Link from "next/link";
import { BookOpenCheck, MapPin, Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" href="/">
            <span className="brand-mark"><BookOpenCheck size={21} /></span>
            <span>mentor<span className="brand-accent">lagbe</span></span>
          </Link>
          <p>Good learning starts with the right person beside you.</p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <Link href="/tuitions">Browse tuitions</Link>
          <Link href="/pricing">Plans & pricing</Link>
          <Link href="/#how-it-works">How it works</Link>
        </div>
        <div className="footer-links footer-contact">
          <h3>Say hello</h3>
          <a href="mailto:hello@mentorlagbe.app"><Mail size={15} /> hello@mentorlagbe.app</a>
          <a href="tel:+8801712345678"><Phone size={15} /> +880 1712-345678</a>
          <span><MapPin size={15} /> Dhaka, Bangladesh</span>
        </div>
        <div className="footer-social">
          <h3>Stay connected</h3>
          <a aria-label="MentorLagbe on X" className="social-x" href="https://x.com/mentorlagbe" rel="noreferrer" target="_blank">
            <svg aria-hidden="true" fill="currentColor" height="14" viewBox="0 0 24 24" width="14"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© MentorLagbe. Made for curious minds.</span>
        <span>Thoughtful learning, closer to home.</span>
      </div>
    </footer>
  );
}

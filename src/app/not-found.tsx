import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="status-section">
      <div className="status-card">
        <span className="status-icon">404</span>
        <div className="eyebrow"><span className="eyebrow-dot" /> This page took a wrong turn</div>
        <h1>We can’t find that page.</h1>
        <p>It may have moved, or the link might not be quite right.</p>
        <Link className="button" href="/"><ArrowLeft size={16} /> Back to home</Link>
      </div>
    </section>
  );
}

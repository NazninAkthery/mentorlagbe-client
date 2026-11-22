import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <section className="status-section">
      <div className="status-card">
        <span className="status-icon"><ArrowLeft size={24} /></span>
        <div className="eyebrow"><span className="eyebrow-dot" /> No charge was made</div>
        <h1>Take your time.</h1>
        <p>Your checkout was cancelled and your plan hasn’t changed. You can return to pricing whenever you’re ready.</p>
        <Link className="button" href="/pricing">Back to plans</Link>
      </div>
    </section>
  );
}

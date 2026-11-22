import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <section className="status-section">
      <div className="status-card">
        <span className="status-icon"><Check size={27} /></span>
        <div className="eyebrow"><span className="eyebrow-dot" /> Payment received</div>
        <h1>You’re on your way.</h1>
        <p>Stripe is confirming your payment. Your Pro plan will activate when the secure payment confirmation reaches MentorLagbe.</p>
        <Link className="button" href="/dashboard">Go to dashboard <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

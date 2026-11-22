import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { SubscribeButton } from "@/components/subscribe-button";

const tutorFeatures = ["Unlimited active tuition posts", "Manage all your applications", "A profile that shows your teaching style", "Pro tutor badge"];
const studentFeatures = ["Apply to as many tuitions as you like", "Priority booking notifications", "Keep a clear view of your applications", "Pro learner badge"];
const freeFeatures = ["Browse and search every approved tuition", "Apply to tuitions and track each reply", "Post up to two active tuitions as a tutor", "Manage applications for each of your posts"];

export default function PricingPage() {
  return (
    <>
      <section className="page-hero"><div className="page-shell">
        <div className="eyebrow"><span className="eyebrow-dot" /> Simple plans, more room to grow</div>
        <h1>Choose the support<br />that fits your next step.</h1>
        <p>Start free. Upgrade when you’re ready for a little more room to learn, teach, and connect.</p>
      </div></section>
      <section className="section">
        <div className="pricing-cards">
          <article className="plan-card">
            <div className="plan-head"><h2>Free</h2><Check size={19} /></div>
            <div className="plan-price">$0<small> / always</small></div>
            <p>Everything you need to start learning or teaching.</p>
            <ul>{freeFeatures.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul>
            <Link className="button" href="/sign-up">Start free</Link>
          </article>
          <article className="plan-card">
            <div className="plan-head"><h2>Pro for Tutors</h2><Sparkles color="#839d52" size={19} /></div>
            <div className="plan-price">$15<small> / month</small></div>
            <p>More ways to share what you teach.</p>
            <ul>{tutorFeatures.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul>
            <SubscribeButton role="tutor" />
          </article>
          <article className="plan-card featured">
            <div className="plan-head"><h2>Pro for Students</h2><span className="status-badge approved">For learners</span></div>
            <div className="plan-price">$10<small> / month</small></div>
            <p>More confidence finding your guide.</p>
            <ul>{studentFeatures.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul>
            <SubscribeButton role="student" />
          </article>
        </div>
        <p className="pricing-note">Prices are shown in USD. Payment details are securely processed by Stripe. A plan is activated only after confirmed payment.</p>
      </section>
    </>
  );
}

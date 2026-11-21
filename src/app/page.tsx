import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight, Check, Compass, GraduationCap, HeartHandshake,
  Search, Sparkles, UsersRound,
} from "lucide-react";
import { SubscribeButton } from "@/components/subscribe-button";
import { TuitionCard } from "@/components/tuition-card";
import { getTuitions, isDemoMode } from "@/lib/data";

const steps = [
  { title: "Tell us what you need", text: "Choose a subject, level, budget, and the way you like to learn." },
  { title: "Meet your match", text: "Explore thoughtful profiles and find a tutor who fits your goals." },
  { title: "Apply with confidence", text: "Share your schedule and learning goals directly with a tutor." },
  { title: "Grow at your pace", text: "Agree a routine together and make steady, meaningful progress." },
];

const subjects = [
  ["∑", "Mathematics"], ["◉", "Physics"], ["⚗", "Chemistry"],
  ["✳", "Biology"], ["Ab", "English"], ["{ }", "Programming"], ["A", "IELTS"],
];

const stories = [
  { initials: "TA", name: "Tahmid A.", role: "HSC student, Dhaka", quote: "I found a physics tutor who explains the why, not just the formula. Studying finally feels less overwhelming." },
  { initials: "NR", name: "Nabila R.", role: "Parent, Chattogram", quote: "The filters made it easy to compare options near home. We found a patient teacher who really understands our daughter." },
  { initials: "FK", name: "Farhan K.", role: "Programming tutor", quote: "I can share my teaching style and manage enquiries in one place. It feels personal without being complicated." },
];

export default async function Home() {
  await connection();
  const tuitions = (await getTuitions()).slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="hero-blob" />
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> A little closer to your next big step</div>
            <h1>Find your person.<br />Find your <em>way forward.</em></h1>
            <p>Thoughtful tutors, small learning groups, and mentorship that meets you where you are.</p>
            <div className="hero-actions">
              <Link className="button" href="/tuitions">Explore tuitions <ArrowRight size={17} /></Link>
              <Link className="text-link" href="/sign-up">Teach with us <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars"><span>R</span><span>N</span><span>S</span><span>A</span></div>
              <span><strong>Learning, made personal.</strong><br />For every kind of curious mind.</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration of a welcoming learning space">
            <span className="hero-spark">✳</span>
            <div className="hero-board">
              <div className="board-grid" />
              <span className="board-letter">Learn<br />& grow</span>
              <span className="board-equation">ideas + practice = progress</span>
              <span className="board-note">one step at a time</span>
            </div>
            <div className="study-card study-card-top">
              <span className="study-icon"><GraduationCap size={19} /></span>
              <span><strong>Made for your goals</strong><small>One good match can change a lot</small></span>
            </div>
            <div className="study-card study-card-bottom">
              <span className="study-icon"><HeartHandshake size={19} /></span>
              <span><strong>Learn together</strong><small>Support that feels like you</small></span>
            </div>
          </div>
        </div>
      </section>

      <div className="stats-strip">
        <div className="stat-item"><span className="stat-icon"><UsersRound size={18} /></span><span><strong>120+</strong><small>active tutors</small></span></div>
        <div className="stat-item"><span className="stat-icon"><GraduationCap size={18} /></span><span><strong>1,800+</strong><small>learners matched</small></span></div>
        <div className="stat-item"><span className="stat-icon"><Compass size={18} /></span><span><strong>40+</strong><small>subjects covered</small></span></div>
      </div>

      <section className="section">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-dot" /> A good place to begin</div><h2>Learning opportunities,<br />picked with care.</h2></div>
          <Link className="text-link" href="/tuitions">See all tuitions <ArrowRight size={16} /></Link>
        </div>
        {isDemoMode() && <p className="demo-note"><Sparkles size={14} /> Sample listings for preview</p>}
        <div className="tuition-grid">
          {tuitions.map((tuition) => <TuitionCard key={tuition._id} tuition={tuition} />)}
        </div>
        <div className="center-action"><Link className="button" href="/tuitions">Browse all opportunities <ArrowRight size={16} /></Link></div>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="section">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> The simple version</div><h2>Good learning is a<br />shared journey.</h2></div>
            <p>Finding the right support should feel clear and human. Here’s how MentorLagbe helps you get started.</p>
          </div>
          <div className="steps-grid">{steps.map((step, index) => (
            <article className="step-card" key={step.title}>
              <span className="step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p>
            </article>
          ))}</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-dot" /> A world of subjects</div><h2>Start with what<br />sparks your curiosity.</h2></div>
          <Link className="text-link" href="/tuitions"><Search size={16} /> Find a subject</Link>
        </div>
        <div className="subjects">{subjects.map(([symbol, subject]) => <Link className="subject-chip" href={`/tuitions?subject=${encodeURIComponent(subject)}`} key={subject}><span>{symbol}</span>{subject}</Link>)}</div>
      </section>

      <section className="steps-section">
        <div className="section">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> A few kind words</div><h2>Small wins add up.</h2></div><p>Learning is personal. We’re here to help more people find the support that feels right.</p></div>
          <div className="quote-grid">{stories.map((story) => (
            <article className="quote-card" key={story.name}>
              <div className="stars" aria-label="5 out of 5 stars">★★★★★</div><p>“{story.quote}”</p>
              <div className="quote-author"><span className="tutor-avatar">{story.initials}</span><span>{story.name}<small>{story.role}</small></span></div>
            </article>
          ))}</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-dot" /> Room to grow</div><h2>Free to start.<br />Pro when you’re ready.</h2></div>
          <Link className="text-link" href="/pricing">Compare plans <ArrowRight size={16} /></Link>
        </div>
        <div className="pricing-cards">
          <article className="plan-card">
            <div className="plan-head"><h2>Free</h2><Check size={19} /></div>
            <div className="plan-price">$0<small> / always</small></div>
            <p>Everything you need to begin.</p>
            <ul>
              <li><Check size={15} /> Browse and search approved tuitions</li>
              <li><Check size={15} /> Apply as a student, or post up to two tuitions as a tutor</li>
            </ul>
            <Link className="button" href="/sign-up">Start free</Link>
          </article>
          <article className="plan-card">
            <div className="plan-head"><h2>Pro Tutor</h2><Sparkles color="#839d52" size={19} /></div>
            <div className="plan-price">$15<small> / month</small></div>
            <p>More room to teach and grow.</p>
            <ul>
              <li><Check size={15} /> Unlimited active tuition posts</li>
              <li><Check size={15} /> Pro tutor badge on your listings</li>
            </ul>
            <SubscribeButton role="tutor" />
          </article>
          <article className="plan-card featured">
            <div className="plan-head"><h2>Pro Student</h2><span className="status-badge approved">For learners</span></div>
            <div className="plan-price">$10<small> / month</small></div>
            <p>Priority support for popular tuitions.</p>
            <ul>
              <li><Check size={15} /> Priority booking notifications</li>
              <li><Check size={15} /> Keep a clear view of your applications</li>
            </ul>
            <SubscribeButton role="student" />
          </article>
        </div>
      </section>
    </>
  );
}

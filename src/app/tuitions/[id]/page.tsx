import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, MapPin, Monitor, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ApplicationForm } from "@/components/application-form";
import { demoTuitions, formatTaka, type Tuition } from "@/lib/data";

async function findTuition(id: string): Promise<Tuition | undefined> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return demoTuitions.find((tuition) => tuition._id === id);

  const response = await fetch(`${apiUrl}/api/tuitions/${encodeURIComponent(id)}`, { next: { revalidate: 60 } });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`Could not load this tuition (${response.status}).`);
  const result = (await response.json()) as { item: Tuition };
  return result.item;
}

export default async function TuitionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await connection();
  const tuition = await findTuition(id);
  if (!tuition) notFound();

  return (
    <>
      <section className="page-hero">
        <div className="page-shell">
          <Link className="text-link" href="/tuitions"><ArrowLeft size={15} /> Back to browse</Link>
        </div>
      </section>
      <section className="page-shell detail-layout">
        <article className="detail-content">
          {tuition.bannerImage?.startsWith("http") ? (
            <div className="detail-banner"><Image alt={`${tuition.title} banner`} height={600} src={tuition.bannerImage} unoptimized width={1200} /></div>
          ) : (
            <div className={`detail-art art-${tuition.subject.toLowerCase().replaceAll(" ", "-")}`}><span className="art-symbol" aria-hidden="true">✦</span></div>
          )}
          <div className="detail-pills"><span>{tuition.subject}</span><span>{tuition.classLevel}</span><span>{tuition.mode}</span></div>
          <h1>{tuition.title}</h1>
          <p>{tuition.description}</p>
          <div className="detail-pills">
            <span><UsersRound size={14} /> {tuition.daysPerWeek} days each week</span>
            <span>{tuition.mode === "Online" ? <Monitor size={14} /> : <MapPin size={14} />} {tuition.location}</span>
          </div>
          <h2>About this learning opportunity</h2>
          <p>Every learner starts somewhere different. Connect with {tuition.tutorName} to talk about your goals, preferred schedule, and how you learn best.</p>
        </article>
        <aside className="detail-side">
          <h2>Monthly tuition</h2>
          <div className="detail-price">{formatTaka(tuition.monthlyFee)}<small> / month</small></div>
          <div className="tutor-profile"><span className="tutor-avatar">{tuition.tutorName.slice(0, 1)}</span><span><strong>{tuition.tutorName}</strong><small>MentorLagbe tutor</small></span></div>
          <h2>Interested? Say hello.</h2>
          <ApplicationForm tuitionId={tuition._id} />
          <p className="detail-side-note">Your contact details are shared only with this tutor.</p>
        </aside>
      </section>
    </>
  );
}

import Link from "next/link";
import { ArrowUpRight, MapPin, Monitor, UsersRound } from "lucide-react";
import { formatTaka, type Tuition } from "@/lib/data";

const illustrations: Record<string, string> = {
  Mathematics: "art-math",
  Physics: "art-physics",
  IELTS: "art-ielts",
  Programming: "art-code",
  Chemistry: "art-chemistry",
  English: "art-english",
  Biology: "art-biology",
  Accounting: "art-accounting",
  "General Studies": "art-primary",
  Economics: "art-economics",
  Bangla: "art-bangla",
};

const symbols: Record<string, string> = {
  Mathematics: "∑", Physics: "◉", IELTS: "A", Programming: "{ }",
  Chemistry: "⚗", English: "Ab", Biology: "✳", Accounting: "∷",
  "General Studies": "✦", Economics: "↗", Bangla: "অ",
};

export function TuitionCard({ tuition }: { tuition: Tuition }) {
  return (
    <article className="tuition-card">
      <div className={`tuition-art ${illustrations[tuition.subject] ?? "art-default"}`}>
        <span className="art-subject">{tuition.subject}</span>
        <span aria-hidden="true" className="art-symbol">{symbols[tuition.subject] ?? "✦"}</span>
        <span className="mode-label">{tuition.mode === "Online" ? <Monitor size={13} /> : <MapPin size={13} />}{tuition.mode}</span>
      </div>
      <div className="tuition-content">
        <div className="class-tag">{tuition.classLevel}</div>
        <h3><Link href={`/tuitions/${tuition._id}`}>{tuition.title}</Link></h3>
        <div className="tutor-line"><span className="tutor-avatar">{tuition.tutorName.slice(0, 1)}</span><span>{tuition.tutorName}</span></div>
        <div className="card-meta">
          <span><UsersRound size={15} /> {tuition.daysPerWeek} days / week</span>
          <span><MapPin size={15} /> {tuition.location}</span>
        </div>
        <div className="card-bottom">
          <span className="fee">{formatTaka(tuition.monthlyFee)}<small> / month</small></span>
          <Link aria-label={`View ${tuition.title}`} className="card-arrow" href={`/tuitions/${tuition._id}`}><ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </article>
  );
}

import { connection } from "next/server";
import { BrowseExplorer } from "@/components/browse-explorer";
import { getTuitions } from "@/lib/data";

export default async function TuitionsPage() {
  await connection();
  const tuitions = await getTuitions();
  const demoMode = !process.env.NEXT_PUBLIC_API_URL;

  return (
    <>
      <section className="page-hero">
        <div className="page-shell">
          <div className="eyebrow"><span className="eyebrow-dot" /> Browse with curiosity</div>
          <h1>Find a way of learning<br />that feels like you.</h1>
          <p>Explore subject-wise tuition and mentorship from people who care about helping you grow.</p>
        </div>
      </section>
      <section className="page-shell listing-section">
        <BrowseExplorer demoMode={demoMode} initialTuitions={tuitions} />
      </section>
    </>
  );
}

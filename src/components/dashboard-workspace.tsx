"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight, BookOpen, Check, ClipboardList, CreditCard, LayoutDashboard,
  LoaderCircle, LogIn, Menu, Plus, Shield, UserRound, UsersRound,
} from "lucide-react";
import { toast } from "sonner";
import { ImageUploadField } from "@/components/image-upload";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api-client";

type Role = "student" | "tutor" | "admin";
type DashboardPage = "overview" | "my-applications" | "my-tuitions" | "post-tuition" | "applicants" | "users" | "tuitions" | "transactions" | "profile";
type DashboardRow = {
  _id?: string;
  title?: string;
  tuitionTitle?: string;
  name?: string;
  email?: string;
  userEmail?: string;
  studentName?: string;
  studentEmail?: string;
  tutorName?: string;
  tutorEmail?: string;
  subject?: string;
  classLevel?: string;
  mode?: "Online" | "Offline";
  location?: string;
  daysPerWeek?: number;
  description?: string;
  bannerImage?: string;
  userName?: string;
  userRole?: string;
  planName?: string;
  monthlyFee?: number;
  amount?: number;
  status?: string;
  approvalStatus?: string;
  isActive?: boolean;
  plan?: string;
  role?: string;
  transactionId?: string;
  paidAt?: string;
  appliedAt?: string;
  preferredSchedule?: string;
  studentPhone?: string;
  studentNote?: string;
  currency?: string;
};
type Stats = { label: string; value: string | number }[];

const pageDetails: Record<DashboardPage, { title: string; subtitle: string }> = {
  overview: { title: "Your learning, at a glance.", subtitle: "A thoughtful place to keep your next steps in view." },
  "my-applications": { title: "My applications", subtitle: "Keep track of the learning opportunities you’ve reached out to." },
  "my-tuitions": { title: "My tuitions", subtitle: "Manage your listings and let learners know when you’re available." },
  "post-tuition": { title: "Share what you teach", subtitle: "Create a clear listing to help the right learners find you." },
  applicants: { title: "Learners who reached out", subtitle: "Review enquiries and decide on the next step together." },
  users: { title: "People in the community", subtitle: "Manage account roles and keep the learning space welcoming." },
  tuitions: { title: "Tuition review", subtitle: "Review tutor listings before they appear in browse." },
  transactions: { title: "Subscription payments", subtitle: "Review confirmed plan payments." },
  profile: { title: "Your profile", subtitle: "A little context helps people get to know you." },
};

const roleNavigation: Record<Role, { href: string; label: string; icon: typeof LayoutDashboard }[]> = {
  student: [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/student/my-applications", label: "My applications", icon: ClipboardList },
    { href: "/dashboard/profile", label: "Update profile", icon: UserRound },
  ],
  tutor: [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/tutor/post-tuition", label: "Post a tuition", icon: Plus },
    { href: "/dashboard/tutor/my-tuitions", label: "My tuitions", icon: BookOpen },
    { href: "/dashboard/tutor/applicants", label: "Applicants", icon: UsersRound },
    { href: "/dashboard/profile", label: "Update profile", icon: UserRound },
  ],
  admin: [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Users", icon: UsersRound },
    { href: "/dashboard/admin/tuitions", label: "Tuitions", icon: BookOpen },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: CreditCard },
    { href: "/dashboard/profile", label: "Update profile", icon: UserRound },
  ],
};

const listEndpoints: Partial<Record<DashboardPage, string>> = {
  "my-applications": "/api/applications/mine",
  "my-tuitions": "/api/tuitions/mine",
  applicants: "/api/applications/received",
  users: "/api/admin/users",
  tuitions: "/api/admin/tuitions",
  transactions: "/api/admin/payments",
};

function getRole(session: unknown): Role | undefined {
  if (!session || typeof session !== "object" || !("user" in session)) return undefined;
  const user = session.user;
  if (!user || typeof user !== "object" || !("role" in user)) return undefined;
  const role = user.role;
  return role === "student" || role === "tutor" || role === "admin" ? role : undefined;
}

export function DashboardWorkspace({
  page,
  requiredRole,
}: {
  page: DashboardPage;
  requiredRole?: Role;
}) {
  const { data: session, isPending } = authClient.useSession();
  const role = getRole(session);
  const router = useRouter();
  const pathname = usePathname();
  const [rows, setRows] = useState<DashboardRow[]>([]);
  const [stats, setStats] = useState<Stats>([]);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [profile, setProfile] = useState({ name: "", phone: "", bio: "", image: "" });
  const [editing, setEditing] = useState<DashboardRow | null>(null);
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [sideCollapsed, setSideCollapsed] = useState(false);
  const details = pageDetails[page];

  const refresh = useCallback(async () => {
    if (!role) return;
    setBusy(true);
    try {
      const endpoint = listEndpoints[page];
      if (endpoint) {
        const result = await apiRequest<{ items: DashboardRow[] }>(endpoint);
        setRows(result.items);
      } else if (page === "overview") {
        const result = await apiRequest<{ stats: Stats }>("/api/dashboard");
        setStats(result.stats);
      } else if (page === "profile") {
        const result = await apiRequest<{ profile: { name: string; phone?: string; bio?: string; image?: string } }>("/api/profile");
        setProfile({
          name: result.profile.name ?? "",
          phone: result.profile.phone ?? "",
          bio: result.profile.bio ?? "",
          image: result.profile.image ?? "",
        });
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load this dashboard.");
    } finally {
      setBusy(false);
      setLoaded(true);
    }
  }, [page, role]);

  useEffect(() => {
    if (!role) return;
    const timer = window.setTimeout(() => { void refresh(); }, 0);
    return () => window.clearTimeout(timer);
  }, [refresh, role]);

  const allowed = !requiredRole || requiredRole === role;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    try {
      if (page === "post-tuition") {
        await apiRequest("/api/tuitions", {
          method: "POST",
          body: JSON.stringify({
            title: form.get("title"),
            subject: form.get("subject"),
            classLevel: form.get("classLevel"),
            mode: form.get("mode"),
            location: form.get("location"),
            monthlyFee: Number(form.get("monthlyFee")),
            daysPerWeek: Number(form.get("daysPerWeek")),
            description: form.get("description"),
            bannerImage: form.get("bannerImage"),
          }),
        });
        toast.success("Your tuition has been submitted for review.");
        router.push("/dashboard/tutor/my-tuitions");
      } else if (page === "my-tuitions" && editing?._id) {
        await apiRequest(`/api/tuitions/${editing._id}`, {
          method: "PATCH",
          body: JSON.stringify({
            title: form.get("title"),
            subject: form.get("subject"),
            classLevel: form.get("classLevel"),
            mode: form.get("mode"),
            location: form.get("location"),
            monthlyFee: Number(form.get("monthlyFee")),
            daysPerWeek: Number(form.get("daysPerWeek")),
            description: form.get("description"),
            bannerImage: form.get("bannerImage"),
          }),
        });
        setEditing(null);
        toast.success("Your edits were submitted for review.");
        await refresh();
      } else {
        await apiRequest("/api/profile", {
          method: "PATCH",
          body: JSON.stringify({
            name: form.get("name"),
            phone: form.get("phone"),
            bio: form.get("bio"),
            image: form.get("image"),
          }),
        });
        toast.success("Your profile has been updated.");
        await refresh();
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save your changes.");
    } finally {
      setBusy(false);
    }
  }

  async function mutate(path: string, method: "PATCH" | "DELETE", body?: object) {
    try {
      await apiRequest(path, { method, body: body ? JSON.stringify(body) : undefined });
      toast.success("Your update has been saved.");
      await refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save your update.");
    }
  }

  if (isPending) return <div className="page-shell listing-section"><div className="skeleton" /></div>;
  if (!session) return (
    <section className="auth-section"><div className="auth-card role-required">
      <span className="status-icon"><LogIn size={23} /></span><h1>Sign in to your dashboard.</h1>
      <p>Your dashboard is private to your account.</p><Link className="button" href="/sign-in">Sign in</Link>
    </div></section>
  );
  if (!role || !allowed) return (
    <section className="status-section"><div className="status-card">
      <span className="status-icon"><Shield size={22} /></span><h1>This dashboard isn’t available for your role.</h1>
      <p>You’re signed in as {role ?? "a member"}. Use your role’s dashboard to continue.</p><Link className="button" href="/dashboard">Go to my dashboard</Link>
    </div></section>
  );

  const links = roleNavigation[role];
  const itemTitle = (row: DashboardRow) => row.title ?? row.tuitionTitle ?? row.name ?? "MentorLagbe member";
  const statusValue = (row: DashboardRow) => row.status ?? row.approvalStatus ?? "—";

  return (
    <div className={`dashboard-shell${sideCollapsed ? " side-collapsed" : ""}`}>
      <aside className="dashboard-side">
        <div className="dashboard-side-heading"><span><h2>My dashboard</h2><p>{role} workspace</p></span><button aria-expanded={navigationOpen} aria-label="Toggle dashboard navigation" className="dashboard-toggle" onClick={() => { setNavigationOpen((open) => !open); setSideCollapsed((collapsed) => !collapsed); }} type="button"><Menu size={18} /></button></div>
        <nav className={`dashboard-links${navigationOpen ? " is-open" : ""}`}>
          {links.map(({ href, label, icon: Icon }) => <Link className={pathname === href ? "active" : ""} href={href} key={href}><Icon size={15} />{label}</Link>)}
        </nav>
      </aside>
      <section className="dashboard-main">
        <button aria-label="Show dashboard navigation" className="dashboard-reopen" onClick={() => setSideCollapsed(false)} type="button"><Menu size={16} /></button>
        <div className="eyebrow"><span className="eyebrow-dot" /> Your MentorLagbe space</div>
        <h1>{details.title}</h1><p className="dashboard-subtitle">{details.subtitle}</p>

        {page === "overview" && <>
          <div className="dash-stat-grid">
            {(stats.length ? stats : [{ label: "Your plan", value: "Free" }]).map((stat) => <div className="dash-stat" key={stat.label}><span>{stat.label}</span><strong>{stat.value}</strong></div>)}
          </div>
          <div className="dash-panel"><h2>A good next step</h2><p className="dashboard-subtitle">Explore the dashboard tools to keep your learning journey moving.</p>
            <Link className="text-link" href={role === "student" ? "/tuitions" : links[1]?.href ?? "/dashboard"}>{role === "student" ? "Browse tuition opportunities" : "Open your workspace"} <ArrowUpRight size={15} /></Link>
          </div>
        </>}

        {page === "post-tuition" && <form className="dashboard-form" onSubmit={submit}>
          <label className="form-label">Tuition title<input className="field" maxLength={120} name="title" placeholder="e.g. HSC Physics, explained visually" required /></label>
          <div className="form-grid">
            <label className="form-label">Subject<select className="select-field" name="subject" required><option value="">Choose subject</option>{["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla", "Accounting", "Economics", "IELTS", "Programming", "General Studies"].map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="form-label">Class level<select className="select-field" name="classLevel" required><option value="">Choose level</option>{["Class 4-5", "Class 6-8", "Class 7-8", "Class 9-10", "Class 11-12", "HSC", "University", "Adult learner"].map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <div className="form-grid">
            <label className="form-label">Mode<select className="select-field" name="mode"><option>Online</option><option>Offline</option></select></label>
            <label className="form-label">Location<input className="field" maxLength={120} name="location" placeholder="Online or neighborhood, city" required /></label>
          </div>
          <div className="form-grid">
            <label className="form-label">Monthly fee (৳)<input className="field" max={1000000} min={1} name="monthlyFee" required type="number" /></label>
            <label className="form-label">Days per week<input className="field" max={7} min={1} name="daysPerWeek" required type="number" /></label>
          </div>
          <label className="form-label">Description<textarea className="textarea-field" maxLength={2000} name="description" placeholder="What will learners explore in your sessions?" required /></label>
          <label className="form-label">Cover image<ImageUploadField name="bannerImage" required /></label>
          <button className="button" disabled={busy} type="submit">{busy ? "Submitting…" : "Submit for review"}</button>
        </form>}

        {page === "profile" && <form className="dashboard-form" onSubmit={submit}>
          <label className="form-label">Full name<input className="field" maxLength={100} name="name" onChange={(event) => setProfile({ ...profile, name: event.target.value })} required value={profile.name} /></label>
          <label className="form-label">Phone number<input className="field" maxLength={30} name="phone" onChange={(event) => setProfile({ ...profile, phone: event.target.value })} value={profile.phone} /></label>
          <label className="form-label">A little about you<textarea className="textarea-field" maxLength={1000} name="bio" onChange={(event) => setProfile({ ...profile, bio: event.target.value })} value={profile.bio} /></label>
          <label className="form-label">Profile picture<ImageUploadField key={profile.image} initialUrl={profile.image} name="image" /></label>
          <button className="button" disabled={busy} type="submit">{busy ? "Saving…" : "Save profile"}</button>
        </form>}

        {page === "my-tuitions" && editing && <form className="dashboard-form edit-tuition-form" onSubmit={submit}>
          <div className="edit-form-heading"><h2>Edit tuition</h2><button className="text-link" onClick={() => setEditing(null)} type="button">Cancel</button></div>
          <label className="form-label">Tuition title<input className="field" maxLength={120} name="title" required defaultValue={editing.title} /></label>
          <div className="form-grid">
            <label className="form-label">Subject<select className="select-field" name="subject" required defaultValue={editing.subject}><option value="">Choose subject</option>{["Mathematics", "Physics", "Chemistry", "Biology", "English", "Bangla", "Accounting", "Economics", "IELTS", "Programming", "General Studies"].map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="form-label">Class level<select className="select-field" name="classLevel" required defaultValue={editing.classLevel}><option value="">Choose level</option>{["Class 4-5", "Class 6-8", "Class 7-8", "Class 9-10", "Class 11-12", "HSC", "University", "Adult learner"].map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <div className="form-grid">
            <label className="form-label">Mode<select className="select-field" name="mode" defaultValue={editing.mode}><option>Online</option><option>Offline</option></select></label>
            <label className="form-label">Location<input className="field" maxLength={120} name="location" required defaultValue={editing.location} /></label>
          </div>
          <div className="form-grid">
            <label className="form-label">Monthly fee (৳)<input className="field" max={1000000} min={1} name="monthlyFee" required type="number" defaultValue={editing.monthlyFee} /></label>
            <label className="form-label">Days per week<input className="field" max={7} min={1} name="daysPerWeek" required type="number" defaultValue={editing.daysPerWeek} /></label>
          </div>
          <label className="form-label">Description<textarea className="textarea-field" maxLength={2000} name="description" required defaultValue={editing.description} /></label>
          <label className="form-label">Cover image<ImageUploadField key={editing.bannerImage} initialUrl={editing.bannerImage} name="bannerImage" required /></label>
          <button className="button" disabled={busy} type="submit">{busy ? "Saving…" : "Save changes for review"}</button>
        </form>}

        {listEndpoints[page] && <div className="dash-panel">
          {busy && !loaded ? <div className="skeleton" /> : rows.length ? rows.map((row, index) => {
            const id = row._id ?? "";
            const title = page === "applicants" ? row.studentName ?? "Student applicant"
              : page === "transactions" ? row.userName ?? "MentorLagbe member"
                : itemTitle(row);
            const subtitle = page === "applicants"
              ? [row.studentEmail, row.studentPhone, row.preferredSchedule, row.studentNote].filter(Boolean).join(" · ")
              : page === "transactions"
                ? [row.userEmail, row.userRole, row.planName, typeof row.amount === "number" ? `$${row.amount.toFixed(2)}` : "", row.paidAt ? new Date(row.paidAt).toLocaleDateString() : ""].filter(Boolean).join(" · ")
                : page === "my-applications"
                  ? [row.tutorName, row.tutorEmail, typeof row.monthlyFee === "number" ? `৳${row.monthlyFee}` : "", row.appliedAt ? new Date(row.appliedAt).toLocaleDateString() : ""].filter(Boolean).join(" · ")
                  : row.subject ?? row.studentEmail ?? row.email ?? row.tutorEmail ?? row.transactionId ?? "";
            return <div className="dash-row" key={id || `${title}-${index}`}>
              <span className="dashboard-row-info"><strong>{title}</strong><br /><span className="dashboard-subtitle">{subtitle}</span></span>
              <span className={`status-badge ${statusValue(row)}`}>{statusValue(row)}</span>
              {page === "my-applications" && row.status === "pending" && <button className="text-link" onClick={() => mutate(`/api/applications/${id}`, "DELETE")} type="button">Cancel</button>}
              {page === "my-tuitions" && <div className="row-actions">
                <button className="text-link" onClick={() => setEditing(row)} type="button">Edit</button>
                <button className="text-link" onClick={() => mutate(`/api/tuitions/${id}`, "PATCH", { isActive: !row.isActive })} type="button">{row.isActive ? "Close" : "Reopen"}</button>
                <button className="text-link danger-link" onClick={() => mutate(`/api/tuitions/${id}`, "DELETE")} type="button">Delete</button>
              </div>}
              {page === "applicants" && row.status === "pending" && <div className="row-actions">
                <button aria-label={`Accept ${row.studentName ?? "applicant"}`} className="icon-action" onClick={() => mutate(`/api/applications/${id}`, "PATCH", { status: "accepted" })} type="button"><Check size={15} /></button>
                <button className="text-link danger-link" onClick={() => mutate(`/api/applications/${id}`, "PATCH", { status: "rejected" })} type="button">Decline</button>
              </div>}
              {page === "tuitions" && row.approvalStatus === "pending" && <div className="row-actions">
                <button className="text-link" onClick={() => mutate(`/api/admin/tuitions/${id}`, "PATCH", { approvalStatus: "approved" })} type="button">Approve</button>
                <button className="text-link danger-link" onClick={() => mutate(`/api/admin/tuitions/${id}`, "PATCH", { approvalStatus: "rejected" })} type="button">Reject</button>
              </div>}
              {page === "users" && row.email && <select aria-label={`Role for ${row.email}`} className="select-field role-select" disabled={row.email.toLowerCase() === String(session.user.email ?? "").toLowerCase()} onChange={(event) => mutate(`/api/admin/users/${encodeURIComponent(row.email!)}`, "PATCH", { role: event.target.value })} title="You cannot change your own role." value={row.role ?? "student"}><option value="student">Student</option><option value="tutor">Tutor</option><option value="admin">Admin</option></select>}
            </div>;
          }) : <p className="dashboard-subtitle">{loaded ? "Nothing to show here yet." : "Loading your information…"}</p>}
        </div>}
        {busy && loaded && <p className="dashboard-subtitle"><LoaderCircle className="inline-spinner" size={14} /> Updating…</p>}
      </section>
    </div>
  );
}

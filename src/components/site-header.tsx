"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpenCheck, ChevronDown, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const links = [
  { href: "/", label: "Home" },
  { href: "/tuitions", label: "Browse tuitions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#how-it-works", label: "How it works" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const user = session?.user as
    | (NonNullable<typeof session>["user"] & { role?: string })
    | undefined;

  async function signOut() {
    const result = await authClient.signOut();
    if (result.error) {
      toast.error(result.error.message ?? "Could not sign out.");
      return;
    }
    toast.success("You’re signed out.");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="MentorLagbe home">
          <span className="brand-mark"><BookOpenCheck size={21} strokeWidth={2.2} /></span>
          <span>mentor<span className="brand-accent">lagbe</span></span>
        </Link>
        <button
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`}>
          {links.map((link) => (
            <Link href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <div className="nav-account">
              {user.image ? (
                <Image alt={user.name ?? "Profile"} className="nav-avatar-image" height={32} src={user.image} unoptimized width={32} />
              ) : (
                <span className="nav-avatar">{user.name?.slice(0, 1) ?? "M"}</span>
              )}
              <span className="nav-user-name">{user.name}</span>
              <span className="role-pill">{user.role ?? "student"}</span>
              <div className="account-menu">
                <Link href="/dashboard">Dashboard <ChevronDown size={14} /></Link>
                <Link href="/dashboard/profile">Update profile</Link>
                <button onClick={signOut} type="button">
                  Sign out
                </button>
              </div>
            </div>
          ) : isPending ? (
            <span className="nav-loading" aria-label="Checking account" />
          ) : (
            <div className="nav-actions">
              <Link className="nav-signin" href="/sign-in">Sign in</Link>
              <Link className="button button-small" href="/sign-up">Sign up</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

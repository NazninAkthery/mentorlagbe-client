"use client";

import { useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    toast.error("This page could not be loaded.");
  }, [error]);

  return (
    <section className="status-section">
      <div className="status-card">
        <span className="status-icon">!</span>
        <div className="eyebrow"><span className="eyebrow-dot" /> A small hiccup</div>
        <h1>That didn’t load as expected.</h1>
        <p>Please try again. If the problem continues, come back to the home page.</p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <button className="button" onClick={reset} type="button">Try again</button>
          <Link className="text-link" href="/">Back to home</Link>
        </div>
      </div>
    </section>
  );
}

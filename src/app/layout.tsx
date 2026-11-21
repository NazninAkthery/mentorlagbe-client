import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "MentorLagbe — Learn with the right guide",
  description: "Find thoughtful, subject-wise tutoring and mentorship in Bangladesh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}

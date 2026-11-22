# MentorLagbe

MentorLagbe is a tuition and mentorship marketplace for Bangladesh. Students discover approved tuition listings and apply for sessions, tutors publish and manage batches or one-on-one mentorship, and admins moderate the platform, user roles and subscription payments. This repository contains the Next.js client; the Express + MongoDB API lives in the separate `mentorlagbe-server` repository.

**Live URL:** _deploy and add the live link here before submission._

## Features

- Landing page with hero and search CTA, latest approved tuitions, pricing tiers, how-it-works and subjects/stats sections
- Browse tuitions with server-side search (title/subject), subject, class level and Online/Offline filters, plus pagination
- Tuition details page with a role-restricted apply form — students only, duplicate applications prevented
- Better Auth email/password accounts with student/tutor role selection at sign-up, and JWT-protected API calls
- Student dashboard: overview stats and my applications with cancel-while-pending
- Tutor dashboard: post tuition with ImgBB banner upload, my tuitions CRUD with active toggle, applicant accept/reject
- Admin dashboard: platform stats with Stripe revenue, user role management, tuition approval, transactions
- Update profile page with ImgBB photo upload or image URL
- Stripe Checkout for Pro plans with payment success and cancel pages
- Custom loading, error boundary and not-found pages, toast notifications, responsive layout

## Test accounts

_Create these accounts after deployment and fill in the credentials before sharing the repository._

| Role | Email | Password |
| --- | --- | --- |
| Admin | _fill in_ | _fill in_ |
| Tutor | _fill in_ | _fill in_ |

## Tech and packages

- Next.js (App Router) 16, React 19, TypeScript
- Tailwind CSS 4 for styling
- Better Auth for the authentication client
- Lucide React icons and Sonner toast notifications

## Local setup

Requires Node.js 20.9+. Copy `.env.local.example` to `.env.local` and set `NEXT_PUBLIC_API_URL` to the running API base URL (for example `http://localhost:4000`).

```powershell
npm install
npm run dev
```

The client runs at `http://localhost:3000`. Without `NEXT_PUBLIC_API_URL` the app starts in a clearly labelled sample-data preview mode; authentication, applications, payments and uploads require the API. `NEXT_PUBLIC_*` values are public browser configuration, never secrets — all credentials stay on the server.

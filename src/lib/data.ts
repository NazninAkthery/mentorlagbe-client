export type Tuition = {
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: "Online" | "Offline";
  location: string;
  monthlyFee: number;
  daysPerWeek: number;
  bannerImage: string;
  description: string;
  tutorName: string;
  tutorEmail: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isActive: boolean;
  createdAt: string;
};

const samples: Tuition[] = [
  {
    _id: "tuition-01",
    title: "Build confidence in Higher Math",
    subject: "Mathematics",
    classLevel: "Class 9-10",
    mode: "Offline",
    location: "Dhanmondi, Dhaka",
    monthlyFee: 6000,
    daysPerWeek: 3,
    bannerImage: "math",
    description:
      "A calm, structured approach to algebra, geometry, and problem-solving, with short weekly progress check-ins.",
    tutorName: "Nusrat Jahan",
    tutorEmail: "nusrat.math@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-21T09:00:00.000Z",
  },
  {
    _id: "tuition-02",
    title: "Physics, made visual",
    subject: "Physics",
    classLevel: "HSC",
    mode: "Online",
    location: "Online",
    monthlyFee: 7500,
    daysPerWeek: 3,
    bannerImage: "physics",
    description:
      "Understand the ideas behind each equation with guided practice for mechanics, waves, and electricity.",
    tutorName: "Ahsan Rahman",
    tutorEmail: "ahsan.physics@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-20T12:00:00.000Z",
  },
  {
    _id: "tuition-03",
    title: "IELTS speaking, one conversation at a time",
    subject: "IELTS",
    classLevel: "Adult learner",
    mode: "Online",
    location: "Online",
    monthlyFee: 5000,
    daysPerWeek: 2,
    bannerImage: "ielts",
    description:
      "Friendly live speaking practice with clear feedback on fluency, vocabulary, and confidence.",
    tutorName: "Samira Haque",
    tutorEmail: "samira.ielts@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-19T10:00:00.000Z",
  },
  {
    _id: "tuition-04",
    title: "Programming fundamentals for beginners",
    subject: "Programming",
    classLevel: "University",
    mode: "Online",
    location: "Online",
    monthlyFee: 8000,
    daysPerWeek: 2,
    bannerImage: "code",
    description:
      "Learn to think in code through small projects, practical exercises, and supportive review sessions.",
    tutorName: "Farhan Kabir",
    tutorEmail: "farhan.code@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-18T08:30:00.000Z",
  },
  {
    _id: "tuition-05",
    title: "Chemistry revision studio",
    subject: "Chemistry",
    classLevel: "HSC",
    mode: "Offline",
    location: "Uttara, Dhaka",
    monthlyFee: 6500,
    daysPerWeek: 3,
    bannerImage: "chemistry",
    description:
      "Make organic and physical chemistry easier with topic maps, demonstrations, and exam-style practice.",
    tutorName: "Tanjim Sultana",
    tutorEmail: "tanjim.chem@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-17T14:00:00.000Z",
  },
  {
    _id: "tuition-06",
    title: "English literature & writing lab",
    subject: "English",
    classLevel: "Class 7-8",
    mode: "Offline",
    location: "Mirpur, Dhaka",
    monthlyFee: 4500,
    daysPerWeek: 2,
    bannerImage: "english",
    description:
      "Build strong reading habits, thoughtful writing, and the confidence to share ideas in class.",
    tutorName: "Rafi Ahmed",
    tutorEmail: "rafi.english@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-16T11:00:00.000Z",
  },
  {
    _id: "tuition-07",
    title: "Biology through diagrams and stories",
    subject: "Biology",
    classLevel: "HSC",
    mode: "Online",
    location: "Online",
    monthlyFee: 7000,
    daysPerWeek: 3,
    bannerImage: "biology",
    description:
      "Connect concepts across human physiology, genetics, and ecology with visual notes and quizzes.",
    tutorName: "Mehjabin Chowdhury",
    tutorEmail: "meh.bio@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-15T12:00:00.000Z",
  },
  {
    _id: "tuition-08",
    title: "Accounting made practical",
    subject: "Accounting",
    classLevel: "Class 11-12",
    mode: "Offline",
    location: "Banani, Dhaka",
    monthlyFee: 5500,
    daysPerWeek: 2,
    bannerImage: "accounting",
    description:
      "Practice financial statements and core accounting principles with real-world examples.",
    tutorName: "Mahmud Hasan",
    tutorEmail: "mahmud.acct@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-14T09:45:00.000Z",
  },
  {
    _id: "tuition-09",
    title: "Primary school learning companion",
    subject: "General Studies",
    classLevel: "Class 4-5",
    mode: "Offline",
    location: "Mohammadpur, Dhaka",
    monthlyFee: 4000,
    daysPerWeek: 4,
    bannerImage: "primary",
    description:
      "Patient, all-subject support that helps young learners develop strong study routines.",
    tutorName: "Shaila Akter",
    tutorEmail: "shaila.primary@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-13T08:00:00.000Z",
  },
  {
    _id: "tuition-10",
    title: "Economics for curious minds",
    subject: "Economics",
    classLevel: "University",
    mode: "Online",
    location: "Online",
    monthlyFee: 8500,
    daysPerWeek: 2,
    bannerImage: "economics",
    description:
      "Explore microeconomics and macroeconomics through current examples and guided problem sets.",
    tutorName: "Sabbir Hossain",
    tutorEmail: "sabbir.econ@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-12T13:00:00.000Z",
  },
  {
    _id: "tuition-11",
    title: "Confident Bangla reading club",
    subject: "Bangla",
    classLevel: "Class 6-8",
    mode: "Online",
    location: "Online",
    monthlyFee: 3500,
    daysPerWeek: 2,
    bannerImage: "bangla",
    description:
      "Build vocabulary and expressive reading with short stories, poems, and creative prompts.",
    tutorName: "Maliha Noor",
    tutorEmail: "maliha.bangla@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-11T09:00:00.000Z",
  },
  {
    _id: "tuition-12",
    title: "SAT math problem-solving group",
    subject: "Mathematics",
    classLevel: "Adult learner",
    mode: "Online",
    location: "Online",
    monthlyFee: 9000,
    daysPerWeek: 2,
    bannerImage: "sat",
    description:
      "A focused small-group course on test strategy, timing, and core SAT mathematics concepts.",
    tutorName: "Imran Sayeed",
    tutorEmail: "imran.sat@example.com",
    approvalStatus: "approved",
    isActive: true,
    createdAt: "2026-11-10T10:00:00.000Z",
  },
];

export const demoTuitions = samples;

export async function getTuitions(): Promise<Tuition[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return demoTuitions;

  const response = await fetch(`${apiUrl}/api/tuitions?limit=9`, {
    next: { revalidate: 60 },
  });
  if (!response.ok) {
    throw new Error(`Could not load tuition listings (${response.status}).`);
  }
  const result = (await response.json()) as { items: Tuition[] };
  return result.items;
}

export function formatTaka(amount: number): string {
  return `৳${new Intl.NumberFormat("en-BD").format(amount)}`;
}

export function isDemoMode(): boolean {
  return !process.env.NEXT_PUBLIC_API_URL;
}

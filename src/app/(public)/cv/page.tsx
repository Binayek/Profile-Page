import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Github, Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import CVPrintButton from "@/components/shared/CVPrintButton";

export const metadata: Metadata = {
  title: "CV",
  description:
    "View the CV of Binayek Banstola, a computer engineering student from Nepal.",
  alternates: {
    canonical: "/cv",
  },
  openGraph: {
    title: "CV | Binayek Banstola",
    description:
      "View the CV of Binayek Banstola, a computer engineering student from Nepal.",
    url: "/cv",
    type: "profile",
    images: ["/opengraph-image"],
  },
};

const education = [
  {
    date: "Nov 2023 – Present",
    title: "Computer Engineering",
    institution: "IOE Paschimanchal Campus, Tribhuvan University",
    detail: "Currently in the 7th semester of my bachelor's degree.",
  },
  {
    date: "May 2019 – May 2023",
    title: "Secondary Level",
    institution: "Motherland Secondary School",
    detail:
      "Achieved the 3rd highest GPA (3.92) in the school leaving examination.",
  },
];

const skills = [
  { category: "Programming", technologies: "C++, Python, JavaScript" },
  { category: "Frontend", technologies: "React, Next.js, HTML, CSS" },
  { category: "Backend", technologies: "Node.js, Express.js" },
  { category: "Databases", technologies: "PostgreSQL" },
  { category: "Tools", technologies: "Git, GitHub, Vercel" },
  {
    category: "AI/ML",
    technologies: "AI fundamentals, Deep Learning (currently studying)",
  },
];

const projects = [
  {
    title: "Hello College: Academic Grievance and Feedback Management System",
    details: [
      "Full-stack application development.",
      "React, Node.js, Express.js and PostgreSQL.",
      "JWT-based authentication and role-based access control.",
      "Backend API development and database design.",
    ],
  },
  {
    title: "Personal Portfolio & Blog CMS",
    details: [
      "Next.js full-stack application.",
      "Authentication and protected admin dashboard.",
      "Blog and project management.",
      "Database integration and deployment.",
    ],
  },
];

const achievements = [
  "Runner-up, college-level Hult Prize (2024), with an idea based on natural dye.",
  "National and Provincial Champion, high school-level engineering quiz (2023).",
];

const hobbies = ["Riddle solving: Sudoku, chess, and jigsaw puzzles", "Trekking and hiking"];

function CVSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="cv-section">
      <h2 className="mb-4 border-b border-red-200 pb-2 text-xl font-semibold uppercase tracking-wide text-red-700">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function CVPage() {
  return (
    <div className="cv-page container mx-auto max-w-5xl px-4 py-10 md:py-16">
      <div className="cv-actions mb-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          Choose “Save as PDF” and turn off “Headers and footers” for a clean
          copy.
        </p>
        <CVPrintButton />
      </div>

      <article className="cv-sheet mx-auto max-w-4xl space-y-8 rounded-xl border bg-white p-6 text-slate-900 shadow-sm sm:p-10 md:p-12">
        <header className="flex flex-col gap-6 border-b border-slate-200 pb-8 sm:flex-row sm:items-center">
          <Image
            src="/profile.webp"
            alt="Portrait of Binayek Banstola"
            width={112}
            height={112}
            priority
            className="h-24 w-24 rounded-full object-cover ring-4 ring-red-100 sm:h-28 sm:w-28"
          />
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-bold tracking-tight text-red-700 sm:text-4xl">
              Binayek Banstola
            </h1>
            <p className="mt-2 text-lg font-medium text-slate-700">
              Computer Engineering Student
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="h-4 w-4 text-red-700" />
                Hemja, Pokhara, Nepal
              </span>
              <a
                className="inline-flex items-center gap-2 hover:text-red-700"
                href="tel:+9779846168468"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-red-700" />
                +977-984-6168468
              </a>
              <a
                className="inline-flex items-center gap-2 hover:text-red-700"
                href="mailto:binayekbanstola20o5@gmail.com"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-red-700" />
                binayekbanstola20o5@gmail.com
              </a>
              <Link
                className="inline-flex items-center gap-2 hover:text-red-700"
                href="https://github.com/Binayek"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github aria-hidden="true" className="h-4 w-4 text-red-700" />
                GitHub
              </Link>
              <Link
                className="inline-flex items-center gap-2 hover:text-red-700"
                href="https://www.linkedin.com/in/binayek-banstola-675792455"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin aria-hidden="true" className="h-4 w-4 text-red-700" />
                LinkedIn
              </Link>
              <Link
                className="inline-flex items-center gap-2 hover:text-red-700"
                href="https://www.binayek.com.np/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe aria-hidden="true" className="h-4 w-4 text-red-700" />
                www.binayek.com.np
              </Link>
            </div>
            <p className="mt-5 leading-relaxed text-slate-700">
              A computer engineering student with strong programming
              fundamentals and an interest in entrepreneurship. Eager to learn,
              contribute to impactful projects, and constantly improve.
            </p>
          </div>
        </header>

        <CVSection title="Education">
          <div className="space-y-5">
            {education.map((item) => (
              <div
                key={item.title}
                className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4"
              >
                <p className="text-sm font-medium text-slate-500">{item.date}</p>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-slate-700">{item.institution}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </CVSection>

         <CVSection title="Skills">
          <ul className="space-y-2">
            {skills.map(({ category, technologies }) => (
              <li
                key={category}
                className="grid gap-1 text-slate-700 sm:grid-cols-[8rem_1fr] sm:gap-4"
              >
                <span className="font-semibold">{category}</span>
                <span>{technologies}</span>
              </li>
            ))}
          </ul>
        </CVSection>

        <CVSection title="Projects">
          <div className="space-y-4">
            {projects.map(({ title, details }) => (
              <div key={title} className="cv-project">
                <h3 className="font-semibold text-slate-900">{title}</h3>
                <ul className="mt-2 space-y-1 text-slate-700">
                  {details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <span aria-hidden="true" className="text-red-700">•</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CVSection>

        <CVSection title="Achievements">
          <ul className="space-y-2">
            {achievements.map((achievement) => (
              <li key={achievement} className="flex gap-2 text-slate-700">
                <span aria-hidden="true" className="text-red-700">•</span>
                {achievement}
              </li>
            ))}
          </ul>
        </CVSection>

        <div className="grid gap-8 sm:grid-cols-2">
          <CVSection title="Languages">
            <ul className="space-y-2 text-slate-700">
              <li>English — Intermediate (actively improving)</li>
              <li>Nepali — Native</li>
            </ul>
          </CVSection>
          <CVSection title="Interests">
            <ul className="space-y-2">
              {hobbies.map((hobby) => (
                <li key={hobby} className="flex gap-2 text-slate-700">
                  <span aria-hidden="true" className="text-red-700">•</span>
                  {hobby}
                </li>
              ))}
            </ul>
          </CVSection>
        </div>
      </article>
    </div>
  );
}

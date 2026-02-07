export default function Home() {
  const links = [
    {
      label: "GitHub",
      href: "https://github.com/HamidHarris",
      hoverText: "View code logs",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/harrishamid/",
      hoverText: "Connect with me",
    },
    {
      label: "Resume",
      href: "/Harris-Hamid-Resume.pdf",
      hoverText: "View my resume",
    },
    {
      label: "Email",
      href: "mailto:harrishamid1990@gmail.com",
      hoverText: "Open comms",
    },
  ];

  const highlights = [
    "Entry-level software engineer focused on full-stack development.",
    "Built secure systems with JWT auth, automated testing, and CI/CD.",
    "Comfortable across Node.js, SQL, and modern web frameworks.",
  ];

  const skillGroups = [
    {
      title: "Languages & Frameworks",
      items: [
        "JavaScript",
        "TypeScript",
        "Python",
        "Java",
        "SQL",
        "React",
        "Node.js",
      ],
    },
    {
      title: "Tooling & Practices",
      items: [
        "Git",
        "Linux",
        "Shell scripting",
        "APIs",
        "Debugging",
        "CI/CD",
        "Docker",
      ],
    },
    {
      title: "Cloud & Platforms",
      items: ["AWS S3", "AWS EC2", "Azure DevOps", "PostgreSQL"],
    },
    {
      title: "Core CS",
      items: [
        "Data structures",
        "Algorithms",
        "Operating systems",
        "Networking",
        "Security",
      ],
    },
  ];

  const experience = [
    {
      company: "DataAnnotation",
      role: "AI Trainer (Freelance)",
      timeframe: "Jun 2024 - Present",
      location: "Remote",
      bullets: [
        "Evaluated and debugged AI-generated code across JavaScript and Python stacks.",
        "Resolved critical issues to keep AI-built apps functional and runnable.",
        "Documented fixes to improve maintainability and workflow clarity.",
      ],
    },
    {
      company: "Lonza",
      role: "Software Developer Intern",
      timeframe: "May 2021 - Aug 2022",
      location: "Kingston, ON",
      bullets: [
        "Built a remote monitoring web app with Angular, securing access using JWT auth.",
        "Authored 50+ API unit tests and integrated UAT into Azure Pipelines CI/CD.",
        "Resolved an average of 5 critical backlog issues per release in a .NET environment.",
        "Optimized SQL queries to reduce execution time by 40% and improve reliability.",
      ],
    },
  ];

  const education = {
    school: "McMaster University",
    degree: "B.Eng., Software Engineering and Management",
    timeframe: "Jun 2024",
    location: "Hamilton, ON",
    achievements: ["Deans' Honor List (2019, 2023, 2024)"],
    coursework: [
      "Data Structures and Algorithms",
      "Software Design and Development",
      "Databases",
      "Networking and Security",
      "Operating Systems",
      "Concurrent Programming",
      "Data Mining",
    ],
  };

  return (
    <div className="min-h-screen">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-20 pt-10 md:px-10">
        <header className="flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--accent-2)]">
                Holonet Profile
              </p>
              <h1 className="font-[var(--font-display)] text-3xl tracking-wide md:text-5xl">
                Harris Hamid
              </h1>
              <p className="mt-2 text-sm text-[color:var(--muted)] md:text-base">
                Entry-Level Software Engineer · Full-Stack Development ·
                Security-Minded
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group relative overflow-hidden rounded-full border border-[color:var(--border)] bg-[color:var(--panel)] px-4 py-2 text-sm uppercase tracking-[0.2em] text-[color:var(--fg)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                >
                  <span className="block transition duration-300 group-hover:-translate-y-6 group-hover:opacity-0">
                    {link.label}
                  </span>
                  <span className="pointer-events-none absolute inset-0 flex w-full translate-y-6 items-center justify-center text-center text-[0.6rem] uppercase leading-none tracking-[0.3em] text-[color:var(--accent)] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {link.hoverText}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <section className="grid gap-8 rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-8 md:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <h2 className="font-[var(--font-display)] text-2xl tracking-wide text-[color:var(--accent)]">
                Mission
              </h2>
              <p className="text-base leading-relaxed text-[color:var(--fg)] md:text-lg">
                Software engineering graduate with over a year of experience
                delivering full-stack features, translating wireframes into
                production-ready interfaces, and strengthening application
                reliability through testing and debugging.
              </p>
            </div>
            <div className="space-y-4 rounded-2xl border border-[color:var(--border)] bg-[#0d1320] p-6">
              <p className="font-[var(--font-display)] text-sm uppercase tracking-[0.3em] text-[color:var(--accent-2)]">
                Status Readout
              </p>
              <ul className="space-y-3 text-sm text-[color:var(--muted)]">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[color:var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--panel)] p-4 text-xs text-[color:var(--muted)]">
                Interest: secure interfaces, identity and access patterns, and
                resilient CI/CD pipelines.
              </div>
            </div>
          </section>
        </header>

        <section className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            <h2 className="font-[var(--font-display)] text-xl tracking-wide text-[color:var(--accent)]">
              Core Skills
            </h2>
            <p className="text-sm text-[color:var(--muted)]">
              Full-stack development with an emphasis on shipping reliable,
              secure features and maintaining clean, testable codebases.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5"
              >
                <h3 className="text-sm uppercase tracking-[0.25em] text-[color:var(--accent-2)]">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-[color:var(--fg)]">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[color:var(--border)] px-3 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-[var(--font-display)] text-2xl tracking-wide text-[color:var(--accent)]">
              Experience
            </h2>
            <p className="text-sm text-[color:var(--muted)]">
              Focused on delivery speed, quality, and secure access patterns.
            </p>
          </div>
          <div className="grid gap-4">
            {experience.map((item) => (
              <article
                key={item.company}
                className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[color:var(--fg)]">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[color:var(--muted)]">
                      {item.company} · {item.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[color:var(--accent-2)]">
                    {item.timeframe}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[color:var(--muted)]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-[1fr_1fr]">
          <article className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-6">
            <h2 className="font-[var(--font-display)] text-xl tracking-wide text-[color:var(--accent)]">
              Education
            </h2>
            <p className="mt-2 text-base text-[color:var(--fg)]">
              {education.degree}
            </p>
            <p className="text-sm text-[color:var(--muted)]">
              {education.school} · {education.location}
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[color:var(--accent-2)]">
              {education.timeframe}
            </p>
            <div className="mt-4 text-sm text-[color:var(--muted)]">
              <p className="font-semibold text-[color:var(--fg)]">
                Achievements
              </p>
              <ul className="mt-2 space-y-1">
                {education.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
          <article className="rounded-3xl border border-[color:var(--border)] bg-[#0d1320] p-6">
            <h2 className="font-[var(--font-display)] text-xl tracking-wide text-[color:var(--accent)]">
              Relevant Coursework
            </h2>
            <div className="mt-4 flex flex-wrap gap-2 text-sm text-[color:var(--fg)]">
              {education.coursework.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[color:var(--border)] px-3 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        </section>

        {/* <section className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--panel)] p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <h2 className="font-[var(--font-display)] text-2xl tracking-wide text-[color:var(--accent)]">
                Ready for Full-Stack Missions
              </h2>
              <p className="text-sm text-[color:var(--muted)]">
                Seeking entry-level software engineering roles focused on
                full-stack development, product reliability, and secure systems.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {links.slice(0, 3).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-full border border-[color:var(--border)] bg-[#0d1320] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[color:var(--fg)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section> */}
      </main>
    </div>
  );
}

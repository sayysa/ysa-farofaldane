export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-4xl px-6 py-20 sm:px-10 lg:px-12">

        {/* ── Hero ── */}
        <section className="mb-28 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
            Technical Project Manager
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Nikka Ysabel B.
            <br />
            Farofaldane
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-500">
            I turn big-picture goals into daily tasks, bridge the gap between
            technology and business, and keep projects on schedule — every time.
          </p>
          <div className="mx-auto mt-8 h-px w-16 bg-slate-300" />
        </section>

        {/* ── How I Work ── */}
        <section className="mb-28">
          <SectionHeading>How I Work</SectionHeading>
          <div className="grid gap-10 sm:grid-cols-3">
            <ProcessCard
              n="01"
              title="Bridge Technology &amp; Business"
              description="Translate between engineering teams and stakeholders to align technical execution with business priorities."
            />
            <ProcessCard
              n="02"
              title="Data-Driven Execution"
              description="Use metrics, automation, and analytics to track progress, identify bottlenecks, and drive measurable improvement."
            />
            <ProcessCard
              n="03"
              title="Cross-Functional Coordination"
              description="Lead diverse teams across departments to deliver projects on time, within scope, and with clear communication."
            />
          </div>
        </section>

        {/* ── Metrics ── */}
        <section className="mb-28 rounded-xl bg-slate-100 px-8 py-12 sm:px-12">
          <div className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-4">
            <Metric stat="40%" label="Stakeholder satisfaction increase" />
            <Metric stat="30%" label="Reduction in project delays" />
            <Metric stat="95%" label="Model accuracy achieved" />
            <Metric stat="100%" label="Milestones met on time" />
          </div>
        </section>

        {/* ── Experience ── */}
        <section className="mb-28">
          <SectionHeading>Experience</SectionHeading>
          <div className="relative pl-8 sm:pl-10">
            <div className="absolute bottom-2 left-[11px] top-2 w-px bg-slate-300 sm:left-[15px]" />
            <Role
              title="College &amp; Senior High School Instructor"
              company="First Asia Institute of Technology and Humanities"
              period="Jun 2025 — May 2026"
              items={[
                "Led end-to-end development of 6+ course programs — scoping deliverables, setting milestones, and aligning cross-functional faculty to meet academic standards.",
                "Drove PACUCOA accreditation compliance for the Computer Science Program through documentation, alignment, and strategy.",
                "Spearheaded monthly departmental progress tracking with data-driven reports presented to the College Dean.",
                "Served on the Research Panel for thesis and capstone projects; mentored 1st-year CS students to improve early engagement and retention.",
              ]}
            />
            <Role
              title="Data Analyst Intern"
              company="Nidec Drives"
              period="Mar 2025 — May 2025"
              items={[
                "Built Python automation scripts to clean and normalize 10,000+ competitor product data points across China, India, and Malaysia markets.",
                "Led the Wix-based localization project for the Philippine branch website, achieving a fully functional launch within 6 weeks — projected to increase regional engagement by 50%.",
                "Managed KPI-related tasks ensuring timely and accurate tracking of team performance indicators.",
              ]}
            />
            <Role
              title="Project Management Intern"
              company="First Asia ITH — CCIT Department"
              period="Sep 2024 — Feb 2025"
              items={[
                "Streamlined internal communication by preparing 15+ detailed reports and delivering monthly client presentations, achieving a 40% improvement in stakeholder satisfaction.",
                "Developed comprehensive project timelines that clarified task allocations, resulting in a 30% reduction in delays — 100% of milestones met within deadlines.",
              ]}
            />
            <Role
              title="Machine Learning Intern"
              company="First Asia Institute of Technology and Humanities"
              period="Jun 2024 — Aug 2024"
              items={[
                "Analyzed and resolved dataset inconsistencies, reducing processing time by 40% and accelerating ML development timelines.",
                "Orchestrated image annotation efforts that improved algorithm precision by 25%, enhancing detection speed and reliability for real-time applications.",
              ]}
            />
          </div>
        </section>

        {/* ── Projects ── */}
        <section className="mb-28">
          <SectionHeading>Projects</SectionHeading>
          <div className="grid gap-6 sm:grid-cols-2">
            <ProjectCard
              role="Project Lead"
              name="Snapfolia"
              type="Web-based leaf classifier"
              description="Led the team in enhancing a tree classification web app using YOLOv8, Python, React.js, Flask, and Docker. Achieved 95% model accuracy across 60 tree species while promoting environmental awareness."
              tags={["Python", "React.js", "Flask", "Docker", "YOLOv8"]}
            />
            <ProjectCard
              role="UI/UX Designer & ML Engineer"
              name="Snapfolia GO"
              type="Mobile leaf classifier"
              description="Designed end-to-end UI/UX architecture and interactive mobile wireframes, streamlining user journeys across 60 tree species. Assisted in dataset curation and annotation, achieving 97% overall accuracy."
              tags={["UI/UX", "Mobile", "ML", "Data Annotation"]}
            />
          </div>
        </section>

        {/* ── Skills ── */}
        <section className="mb-28">
          <SectionHeading>Skills &amp; Tools</SectionHeading>
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Management
              </h3>
              <SkillTags
                items={[
                  "Project Management",
                  "Agile",
                  "Cross-functional Coordination",
                  "Documentation",
                  "Stakeholder Communication",
                ]}
              />
            </div>
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Technical
              </h3>
              <SkillTags
                items={["Python", "SQL", "Machine Learning", "Automation", "Zapier"]}
              />
            </div>
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Tools
              </h3>
              <SkillTags
                items={[
                  "Trello",
                  "GitHub",
                  "Wix",
                  "Google Workspace",
                  "Microsoft Office",
                  "Jupyter Notebook",
                  "Roboflow",
                ]}
              />
            </div>
          </div>
        </section>

        {/* ── Education & Competitions ── */}
        <section className="mb-28">
          <SectionHeading>Education &amp; Competitions</SectionHeading>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Education
              </p>
              <p className="text-lg font-semibold text-slate-900">
                BS Computer Science
              </p>
              <p className="text-slate-500">
                First Asia Institute of Technology and Humanities
              </p>
              <p className="mt-1 text-sm text-slate-400">Graduated June 2025</p>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Competitions
              </p>
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-slate-900">
                    KMC Solutions Hackathon
                  </p>
                  <p className="text-sm text-slate-500">
                    2nd Runner-Up — October 2024
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    Philippine Start-Up Challenge 9
                  </p>
                  <p className="text-sm text-slate-500">
                    Participant — September 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section className="mb-20">
          <SectionHeading>Contact</SectionHeading>
          <div className="mx-auto max-w-lg space-y-5">
            <ContactRow label="Email" href="mailto:farofaldaneny@gmail.com">
              farofaldaneny@gmail.com
            </ContactRow>
            <ContactRow label="LinkedIn">Nikka Ysabel Farofaldane</ContactRow>
            <ContactRow label="Phone" href="tel:+639756369568">
              +63 975 636 9568
            </ContactRow>
            <ContactRow label="Location">
              Tanauan City, Batangas
            </ContactRow>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-slate-200 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {year} Nikka Ysabel Farofaldane.</p>
        </footer>
      </main>
    </div>
  );
}

/* ── Components ── */

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-12 flex items-center gap-4">
      <span className="h-px flex-1 bg-slate-200" />
      <h2 className="shrink-0 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
        {children}
      </h2>
      <span className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

function ProcessCard({
  n,
  title,
  description,
}: {
  n: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <span className="text-3xl font-bold text-slate-300">{n}</span>
      <h3 className="mt-2 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 leading-7 text-slate-500">{description}</p>
    </div>
  );
}

function Metric({ stat, label }: { stat: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-slate-800 sm:text-4xl">{stat}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}

function Role({
  title,
  company,
  period,
  items,
}: {
  title: string;
  company: string;
  period: string;
  items: string[];
}) {
  return (
    <div className="relative border-l border-slate-300 pb-10 pl-5 last:pb-0 sm:pl-6">
      <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-slate-300 bg-white sm:-left-[6.5px] sm:h-3 sm:w-3" />
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="text-slate-500">{company}</p>
        </div>
        <p className="shrink-0 text-sm text-slate-400">{period}</p>
      </div>
      <ul className="mt-4 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="leading-7 text-slate-600">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({
  role,
  name,
  type,
  description,
  tags,
}: {
  role: string;
  name: string;
  type: string;
  description: string;
  tags: string[];
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-6 py-7 sm:px-7">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
        {role}
      </p>
      <h3 className="mt-2 text-xl font-semibold text-slate-900">{name}</h3>
      <p className="mt-0.5 text-sm text-slate-400">{type}</p>
      <p className="mt-4 leading-7 text-slate-600">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function SkillTags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-md bg-slate-100 px-2.5 py-1 text-sm text-slate-600"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function ContactRow({
  label,
  href,
  children,
}: {
  label: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-4 border-b border-slate-100 pb-3">
      <span className="w-20 shrink-0 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </span>
      {href ? (
        <a
          href={href}
          className="text-slate-900 transition-colors hover:text-slate-700"
        >
          {children}
        </a>
      ) : (
        <span className="text-slate-900">{children}</span>
      )}
    </div>
  );
}

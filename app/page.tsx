export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:px-10 lg:px-16">
        <section className="mx-auto flex w-full max-w-4xl flex-col gap-12">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-sm shadow-slate-200/70 backdrop-blur-lg sm:p-14">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                Ysabel Farofaldane — Data Analyst
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Turn data into clear insight and confident decisions.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                I help teams discover patterns, communicate findings, and build models that support smarter strategy. From dashboards to predictive analysis, I make data easier to understand.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-50 p-6 shadow-sm shadow-slate-200/50">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Expertise</p>
                <p className="mt-4 text-xl font-semibold text-slate-900">Data visualization</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-sm shadow-slate-200/50">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Focus</p>
                <p className="mt-4 text-xl font-semibold text-slate-900">Business insights</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-sm shadow-slate-200/50">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Tools</p>
                <p className="mt-4 text-xl font-semibold text-slate-900">Python · SQL · Tableau</p>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <section className="space-y-8 rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-sm shadow-slate-200/70 backdrop-blur-lg">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-slate-950">What I do</h2>
                <p className="text-slate-600 leading-7">
                  I partner with product teams, operations leaders, and executives to translate complex data into actionable recommendations. My work includes exploratory analysis, KPI reporting, and presenting clear next steps.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <article className="rounded-3xl bg-slate-50 p-6">
                  <h3 className="text-lg font-semibold text-slate-900">Analysis & reporting</h3>
                  <p className="mt-3 text-slate-600 leading-7">Build reports, dashboards, and executive summaries that guide decisions.</p>
                </article>
                <article className="rounded-3xl bg-slate-50 p-6">
                  <h3 className="text-lg font-semibold text-slate-900">Predictive modeling</h3>
                  <p className="mt-3 text-slate-600 leading-7">Create forecasts and risk models from clean, reliable datasets.</p>
                </article>
                <article className="rounded-3xl bg-slate-50 p-6">
                  <h3 className="text-lg font-semibold text-slate-900">Data storytelling</h3>
                  <p className="mt-3 text-slate-600 leading-7">Translate numbers into narratives with clarity and confidence.</p>
                </article>
                <article className="rounded-3xl bg-slate-50 p-6">
                  <h3 className="text-lg font-semibold text-slate-900">Process improvement</h3>
                  <p className="mt-3 text-slate-600 leading-7">Identify friction and recommend data-driven improvements for teams.</p>
                </article>
              </div>
            </section>

            <aside className="space-y-8 rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-sm shadow-slate-200/70 backdrop-blur-lg">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Contact</p>
                <h2 className="text-2xl font-semibold text-slate-950">Let&apos;s work together</h2>
                <p className="text-slate-600 leading-7">
                  Available for consulting, full-time roles, and freelance projects. I love turning messy questions into clear answers.
                </p>
              </div>
              <div className="space-y-4 rounded-3xl bg-slate-50 p-6">
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="mt-1 text-lg font-medium text-slate-900">ysabel@example.com</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="mt-1 text-lg font-medium text-slate-900">Remote / Europe</p>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}

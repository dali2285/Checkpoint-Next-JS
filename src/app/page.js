import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-10 shadow-sm shadow-slate-200/40">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Next.js Portfolio</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Hi, I’m a frontend developer building modern websites with Next.js.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              I create beautiful, responsive portfolio pages and landing experiences with clean code, fast performance, and polished visuals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                View projects
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50">
                Contact me
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[320px] rounded-[2rem] border border-slate-200 bg-slate-50 p-6 text-center shadow-sm shadow-slate-200/40">
            <div className="mx-auto mb-6 inline-flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-sky-100">
              <Image src="/profile.jpg" alt="Profile illustration" width={160} height={160} />
            </div>
            <h2 className="text-2xl font-semibold text-slate-950">med ali yakoubi</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Frontend engineer • Next.js • Tailwind CSS • Responsive UI</p>
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
          <h3 className="text-xl font-semibold text-slate-950">Projects</h3>
          <p className="mt-4 text-slate-600">A selection of portfolio projects demonstrating frontend design, page transitions, and modern UI patterns.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
          <h3 className="text-xl font-semibold text-slate-950">Skills</h3>
          <ul className="mt-4 space-y-3 text-slate-600">
            <li>React / Next.js</li>
            <li>Tailwind CSS / responsive design</li>
            <li>Component-based UI and page routing</li>
          </ul>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
          <h3 className="text-xl font-semibold text-slate-950">Deploy</h3>
          <p className="mt-4 text-slate-600">This portfolio is ready for build and deployment to Vercel or any Node-based hosting platform.</p>
        </article>
      </section>

      <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/40">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Featured work</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">Design systems and interactive landing pages.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Image src="/project-1.svg" alt="Project 1" width={120} height={120} />
            <Image src="/project-2.svg" alt="Project 2" width={120} height={120} />
            <Image src="/project-3.svg" alt="Project 3" width={120} height={120} />
          </div>
        </div>
      </section>
    </div>
  );
}

import Image from "next/image";

export const metadata = {
  title: "About | Portfolio",
  description: "Learn more about the developer, background, and core skills.",
};

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/40">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_0.65fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">About me</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              I build polished web experiences with modern React and Next.js.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              I enjoy turning design systems into responsive websites, improving load performance, and building reusable components that look great on every screen.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-center">
            <div className="mx-auto mb-6 inline-flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-sky-100">
              <Image src="/profile.jpg" alt="Profile illustration" width={160} height={160} />
            </div>
            <p className="text-slate-700">Creative frontend developer with a passion for clean UI, accessibility, and build-ready apps.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
          <h2 className="text-xl font-semibold text-slate-950">Experience</h2>
          <p className="mt-4 text-slate-600">Building client-facing sites, landing pages, and portfolio projects with a strong focus on responsive design.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
          <h2 className="text-xl font-semibold text-slate-950">Tools</h2>
          <ul className="mt-4 space-y-3 text-slate-600">
            <li>Next.js / React</li>
            <li>Tailwind CSS</li>
            <li>Version control with Git</li>
          </ul>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
          <h2 className="text-xl font-semibold text-slate-950">Values</h2>
          <p className="mt-4 text-slate-600">Clear structure, fast loading experiences, and code that stays easy to maintain.</p>
        </article>
      </section>
    </div>
  );
}

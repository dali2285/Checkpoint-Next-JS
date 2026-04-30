export const metadata = {
  title: "Contact | Portfolio",
  description: "Contact information and how to get in touch.",
};

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/40">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Let’s build something great together.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          I’m available for freelance work, front-end contracts, and portfolio collaborations. Reach out to discuss your next web project.
        </p>
      </section>

      <section className="grid gap-6 rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/40 sm:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-slate-950">Get in touch</h2>
          <p className="mt-4 text-slate-600">Send a message by email or connect on your preferred platform.</p>
          <div className="mt-8 space-y-4 text-slate-700">
            <div>
              <p className="text-sm font-semibold">Email</p>
              <p>medaliyakouby@gmail.com</p>
            </div>
            <div>
              <p className="text-sm font-semibold">Location</p>
              <p>Remote / Worldwide</p>
            </div>
            <div>
              <p className="text-sm font-semibold">LinkedIn</p>
              <p>
                <a href="https://www.linkedin.com/in/medali-yakouby" target="_blank" rel="noreferrer" className="text-sky-600 hover:underline">
                  linkedin.com/in/medali-yakouby
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-3xl bg-slate-50 p-8">
          <p className="text-slate-800">I’m happy to discuss your project timeline, tech stack, or portfolio requirements. Use the email address above to start the conversation.</p>
        </div>
      </section>
    </div>
  );
}

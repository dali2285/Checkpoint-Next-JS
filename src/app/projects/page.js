import Image from "next/image";

export const metadata = {
  title: "Projects | Portfolio",
  description: "Explore portfolio projects built with Next.js and modern front-end practices.",
};

const projects = [
  { 
    title: "DOM Project 1",
    description: "This project is an interactive shopping cart web page built using HTML, CSS, and JavaScript, with a focus on DOM manipulation and user interaction. It allows users to adjust product quantities using “+” and “–” buttons, remove items from the cart, and like products through a heart icon that changes color when clicked. The total price updates dynamically based on quantity changes and item deletions, providing a real-time shopping experience. This project demonstrates my ability to work with JavaScript events, manipulate the DOM efficiently, and create responsive, user-friendly interfaces.",
    image: "/project-1.png",
  },
  {
    title: "Responsive Website for travel Agency / Fictional",
    description: "This project is a responsive travel agency website built using Bootstrap, designed to provide a clean and engaging user experience. It features a structured layout with a navigation bar for easy access to key sections, a visually appealing hero section with a call-to-action, and a destinations grid showcasing travel locations using Bootstrap cards. The site also includes an interactive tours section with an accordion component for organizing packages, a functional contact form for user inquiries, and a simple footer with social media links. Overall, the project demonstrates front-end development skills, responsive design, and effective use of Bootstrap components.",
    image: "/project-2.png",
  },
  {
    title: "AI Portfolio Showcase",
    description: "This project is a one-section landing page created using Lovable, focused on a clean and modern hero design. It features a prominent header displaying my name, a concise subtitle, and a clear call-to-action button labeled “View My Projects.” The layout and color theme were customized using Lovable’s UI tools to achieve a visually appealing and user-friendly interface. After exporting the design, I made manual enhancements in code, such as adjusting typography and spacing for better readability. This project highlights my ability to combine AI-assisted design with hands-on front-end customization.",
    image: "/project-3.png",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200/40">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Projects</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Recent work and portfolio highlights.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Each project demonstrates a focus on responsive visual design, polished interaction, and scalable React structure.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/40">
            <div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-sky-50">
              <Image src={project.image} alt={project.title} width={96} height={96} />
            </div>
            <h2 className="text-xl font-semibold text-slate-950">{project.title}</h2>
            <p className="mt-4 text-slate-600">{project.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

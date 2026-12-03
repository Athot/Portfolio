import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    // {
    //   title: "Support Ticket System",
    //   description:
    //     "A full stack ticket management system with role-based access, ticket categorization, and priority handling.",
    //   tech: ["React", "Node.js", "Express", "MongoDB"],
    //   github: "#",
    //   live: "#",
    // },
    {
      title: "AI Guitar & Vocal Generator",
      type: "website",
      description:
        "An AI-powered system that detects lyrics and guitar chords from audio and generates a structured PDF output.",
      tech: ["Python", "Flask", "Whisper", "TensorFlow"],
      github: "https://github.com/Athot/GuitarChordsGenerator",
      // live: null,
    },
    // {
    //   title: "Online Vegetable Store",
    //   description:
    //     "A full-stack vegetable store web application where customers can browse, view, and purchase fresh vegetables online. It also includes an admin dashboard for managing products, orders, and inventory efficiently.",
    //   tech: ["PHP", "MySQL", "HTML", "JavaScript", "CSS", "Bootstrap"],
    //   github: "https://github.com/Athot/vegetable_store",
    // },
    {
      title: "Employee Management System",
      type: "website",
      description:
        "Secure authentication system with login, registration, protected routes, and persistent user sessions.",
      tech: ["MongoDB", "Express", "React", "Node.js", "tailwindcss"],
      github: "https://github.com/Athot/Employee-Management-System",
      live: "https://employee-management-system-six-mu.vercel.app/",
    },
    {
      title: "PrayagEduAdmin",
      type: "app",
      description:
        "Built and deployed a Flutter-based mobile app for school principals to manage and switch between multiple schools, monitor staff attendance, student attendance, results, and PTM requests with real-time updates.",
      tech: ["Flutter", "PHP", "Mysql"],
      live: "https://apps.apple.com/in/app/prayagedu-admin/id6747156448",
    },
    {
      title: "NEFR (North East Food Recipe)",
      type: "website",
      description:
        "Web application to explore and search diverse North East Indian recipes, with user comments and admin management features",
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      github: " https://github.com/Athot/NEFR_Project",
      // live: null,
    },
    {
      title: "AI-Ready Job Portal",
      type: "website",
      description:
        "Full-stack job portal with role-based authentication, job management, search and filtering, saved jobs, applications, employer applicant management, admin analytics, and job aggregation",
      tech: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
      ],
      github: "https://github.com/Athot/ai-ready-job-portal",
      live: "https://ai-ready-job-portal.vercel.app",
    },
    {
      title: "Stock Portfolio Dashboard",
      type: "website",
      description:
        "Full-stack stock portfolio dashboard with Excel upload, automatic stock grouping by sector, investment value calculations, real-time CMP updates every 15 seconds, and P/E ratio tracking. Integrated financial data sources with backend caching to provide an interactive view of portfolio performance.",
      tech: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "Axios",
        "Recharts",
        "SheetJS (XLSX)",
        "Yahoo Finance API",
        "Cheerio",
      ],
      github: "https://github.com/Athot/portfolio-dashboard",
      live: "https://portfolio-dashboard-six-lake.vercel.app/",
    },

    // indian classification dance
    {
      title: "Indian Classification Dance",
      type: "website",
      description:
        "An AI-powered mobile application that classifies Indian classical dance forms from images using deep learning. This project combines mobile app development and computer vision to explore how artificial intelligence can help people identify and learn about India's rich cultural heritage.",
      tech: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "Axios",
        "Recharts",
        "SheetJS (XLSX)",
        "Yahoo Finance API",
        "Cheerio",
      ],
      live: "https://lnkd.in/p/ddzVibQ8",
    },
    // freeshop

    {
      title: "FreeShop",
      type: "website",
      description:
        "A full-stack e-commerce platform for purchasing fresh fruits and vegetables. Built with Java Spring Boot and React.js, the application features product management, user authentication, shopping cart functionality, customer reviews, and an admin dashboard. Developed as a hands-on project to strengthen backend development skills and explore real-world REST API integration, database management, and full-stack application development.",
      tech: [
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "React",
        "Vite",
        "Tailwind CSS",
        "Axios",
        "MySQL",
        "TiDB Cloud",
      ],
      live: "https://lnkd.in/p/dXTeJfHA",
    },
  ];

  return (
    <section className="py-24 border-t border-white/10" id="projects">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-gray-400 font-semibold text-sm tracking-widest mb-4">
          PROJECTS
        </h3>

        <h2 className="text-4xl font-bold mb-12">Things I’ve Built</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

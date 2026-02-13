import { FiArrowUpRight } from "react-icons/fi";

const projects = [
  {
    title: "Airbnb Clone",
    desc: "Full MERN booking platform",
    link: "https://your-airbnb-link.com",
  },
  {
    title: "Wedding Portfolio",
    desc: "Client photography website",
    link: "https://your-wedding-site.com",
  },
  {
    title: "E-commerce",
    desc: "Admin dashboard + payments",
    link: "https://your-ecommerce.com",
  },
  {
    title: "YouTube Notes Site",
    desc: "Student learning platform",
    link: "https://your-notes-site.com",
  },
];

export default function ProjectsCard() {
  return (
    <div className="rounded-xl bg-linear-to-b from-[#2b2b2f] to-[#1f1f22] p-6 text-white shadow-xl">

      {/* section title */}
      <p className="text-[11px] font-semibold tracking-widest text-gray-400 uppercase mb-4">
        Projects
      </p>

      {/* grid */}
      <div className="grid md:grid-cols-2 gap-4">

        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="
              relative
              rounded-2xl
              bg-[#f3f4f6]
              p-4
              block
              transition-all
              duration-300
              border
              border-transparent
              hover:border-sky-300
              hover:bg-white
              hover:-translate-y-[3px]
              group
            "
          >

            {/* top row */}
            <div className="flex justify-between items-start mb-1 md:mb-2">
              <h4 className="font-semibold text-[17px] md:text-[15px] text-gray-800">
                {project.title}
              </h4>

              <FiArrowUpRight
                size={20}
                className="
                  text-gray-400
                  group-hover:text-sky-500
                  group-hover:translate-x-[2px]
                  group-hover:-translate-y-[2px]
                  transition-all
                  duration-300
                "
              />
            </div>

            {/* description */}
            <p className="text-[12px] text-gray-500 leading-snug">
              {project.desc}
            </p>

          </a>
        ))}

      </div>
    </div>
  );
}

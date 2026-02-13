import { FiArrowUpRight } from "react-icons/fi";

export default function LearningCard() {
  return (
    <div
      className="
        relative
        rounded-3xl
        p-8
        text-white
        flex flex-col
        h-[550px]
        md:h-[500px]
        overflow-hidden

        bg-gradient-to-br
        from-[#57A5FF]
        via-[#8BC4FF]
        to-[#5EA4FF]

        shadow-[0_20px_40px_rgba(0,0,0,0.15)]
      "
    >

      {/* soft reflection overlay */}
      {/* <div className="absolute inset-0 bg-white/10 pointer-events-none"></div> */}

      {/* radial highlight (top-left glow) */}
      {/* <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/20 rounded-full blur-3xl pointer-events-none"></div> */}


      {/* top bar */}
      <div className="relative flex justify-between items-center mb-6">
        <span className="text-[11px] font-semibold uppercase tracking-widest opacity-90">
          NEWSLETTER
        </span>

        <span className="border border-white/40 px-3 py-1 rounded-full text-[11px] backdrop-blur-md bg-white/10">
          Weekly
        </span>
      </div>


      {/* heading + small description */}
      <div className="relative text-center mb-6">
        <h2 className="text-3xl font-extrabold uppercase mb-2 tracking-tight">
          My Learning Path
        </h2>

        <p className="text-sm opacity-90 leading-relaxed">
          Practicing DSA, building real projects and preparing for placements & freelancing.
        </p>
      </div>


      {/* subscribe button */}
      <div className="relative flex justify-center ">
        <a
          href="/resume.pdf"
          className="
            flex items-center gap-2
            px-6 py-3
            rounded-full
            border border-white/40
            text-white text-sm font-semibold
            backdrop-blur-md
            bg-white/10
            hover:bg-white/20
            transition-all duration-300
          "
        >
          Subscribe Now
          <FiArrowUpRight size={16} />
        </a>
      </div>


      {/* large bottom text */}
      <h3 className="relative text-2xl  font-bold leading-tight mt-auto text-white/95">
        Real-world development knowledge, project building, mistakes, fixes and strategies that
        actually make you a better developer.
      </h3>

    </div>
  );
}

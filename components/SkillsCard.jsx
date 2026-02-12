import { HiOutlineRocketLaunch } from "react-icons/hi2";
export default function SkillsCard() {
    return (
        <div
            className="rounded-3xl 
  bg-linear-to-br 
  from-[#FFD5A6] 
  via-[#FFB470] 
  to-[#FF8E21] 
  h-full p-8 flex flex-col justify-between shadow-inner">
            <div>
                <div className="flex justify-between items-center mb-10">
                    <span className="text-[13px] font-semibold text-gray-800 uppercase">
                        Skills
                    </span>
                    <span className="bg-white/40 text-orange-500 px-3 py-1 rounded-full text-[13px] ">
                        Tech Stack
                    </span>
                </div>

                <h2 className="text-6xl font-black text-slate-800 text-center mb-4 tracking-tight">
                    Software
                    <br />
                    Developer
                </h2>

                <p className="text-center text-sm font-medium text-slate-700 px-10">
                    React, Node.js, Express, MongoDB, Tailwind, Next.js and REST
                    APIs.
                </p>

                <button className="w-full py-3 bg-[#111] text-white rounded-xl mt-8 font-bold">
                    View Projects
                </button>
                <div className="w-full px-2 h-px bg-white/40 my-6"></div>


                <p className="text-xs font-semibold tracking-wider text-gray-700  mb-3">
                    OTHER COURSES
                </p>

                <div
                    className="bg-[#f1f2f4] rounded-2xl p-5 flex justify-between items-start
        shadow-[0_6px_12px_rgba(0,0,0,0.08)]  border border-black/5  hover:-translate-y-[2px]  transition-all duration-300 cursor-pointer">
                    {/* text area */}
                    <div>
                        <h3 className="text-2xl font-semibold text-gray-900">
                            Zero to DevOps
                        </h3>

                        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                            Complete beginner-to-pro DevOps foundations.
                        </p>
                    </div>

                    {/* icon */}
                    <div className="ml-4 mt-1">
                        <HiOutlineRocketLaunch
                            size={26}
                            className="text-orange-500"
                        />
                    </div>
                </div>
            </div>

            <p className="text-center text-[10px] font-bold text-gray-600 mt-8">
                Currently preparing for placements & freelancing
            </p>
        </div>
    );
}

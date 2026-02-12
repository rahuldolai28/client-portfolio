import { SiOnlyoffice } from "react-icons/si";

export default function HireCard() {
    return (
        <div className="rounded-xl bg-[#ff5f5f] p-6 text-white">
            <div className="flex justify-between items-start mb-4">
                <span className="text-3xl">
                    <SiOnlyoffice />
                </span>
                <span className="text-xl font-medium">Available for Work</span>
            </div>

            <h3 className="text-2xl font-semibold leading-tight mb-6">
                I build modern websites, portfolios, business sites and
                full-stack web apps for clients and startups.
            </h3>

            <div className="flex justify-center">
                <button className="py-3 px-10 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-red-500 rounded-full  font-bold transition-all duration-300">
                    Hire Me
                </button>
            </div>
        </div>
    );
}

export default function ServicesCard() {
    return (
        <div className="rounded-3xl bg-[#ff8061] p-6 text-white">
            <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold uppercase opacity-80">
                    Services
                </span>
                <span className="border border-white/40 px-3 py-1 rounded-full text-[10px]">
                    Contact
                </span>
            </div>

            <h3 className="text-3xl font-black mb-2">Web Development</h3>

            <p className="text-xs opacity-90 mb-6">
                Portfolio websites, business sites, landing pages and full stack
                applications for clients.
            </p>
            <div className="flex justify-center">
                <button className="px-5 py-2 border border-white/40 bg-[#FF957C]  backdrop-blur-md rounded-full hover:bg-white/30
                 text-md font-semibold  duration-300   transition-all ">
                    Get in Touch
                </button>
            </div>
        </div>
    );
}
 
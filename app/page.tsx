import ProfileCard from "@/components/ProfileCard";
import HireCard from "@/components/HireCard";
import ProjectsCard from "@/components/ProjectsCard";
import SkillsCard from "@/components/SkillsCard";
import LearningCard from "@/components/LearningCard";
import ServicesCard from "@/components/ServicesCard";

export default function Home() {
    return (
        <main className="p-4 md:pt-8 md:px-10">
            <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 z-10">
                {/* top dots */}
                <div className="flex justify-between items-center px-6 pt-6   border-gray-100">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#DA1120]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#E4A300]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#00A844]"></div>
                    </div>

                    <div className="dev-text text-[11px] md:text-[14px] text-gray-950">
                        WEB DEV • DEVOPS • CLOUD NATIVE
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6">
                    {/* left */}
                    <div className="md:col-span-4 flex flex-col gap-4">
                        <ProfileCard />
                        <HireCard />
                        <ProjectsCard />
                    </div>

                    {/* center */}
                    <div className="md:col-span-4">
                        <SkillsCard />
                    </div>

                    {/* right */}
                    <div className="md:col-span-4 flex flex-col gap-4">
                        <LearningCard />
                        <ServicesCard />
                    </div>
                </div>
            </div>
        </main>
    );
}

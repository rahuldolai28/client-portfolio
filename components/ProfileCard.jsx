import Image from "next/image";
import { FaLinkedinIn, FaGithub, FaYoutube, FaInstagram } from "react-icons/fa";

export default function ProfileCard() {
    return (
        <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-[10px]  font-bold text-gray-400 uppercase leading-tight">
                        Full Stack Developer
                        <br />
                        MERN & Freelance
                    </h2>

                    <h1 className="text-2xl md:text-4xl font-black text-gray-950 mt-2">
                        Rahul Dolai
                    </h1>
                    <div className="flex gap-3 mt-6">
                        <a
                            href="#"
                            className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center text-white">
                            <FaLinkedinIn />
                        </a>

                        <a
                            href="#"
                            className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white">
                            <FaGithub />
                        </a>

                        <a
                            href="#"
                            className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white">
                            <FaYoutube />
                        </a>

                        <a
                            href="#"
                            className="w-8 h-8 rounded-full bg-linear-to-tr from-yellow-400 to-pink-500 flex items-center justify-center text-white">
                            <FaInstagram />
                        </a>
                    </div>
                </div>

                <Image
                    src="/profile.png"
                    width={90}
                    height={110}
                    alt="Rahul Dolai Full Stack Developer"
                    className="rounded-xl object-cover"
                />
            </div>
        </div>
    );
}

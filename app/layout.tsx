import type { Metadata } from "next";
import { personSchema } from "./structuredData";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-outfit",
});

const mono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400", "500"],
    variable: "--font-mono",
});

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
    title: "Rahul Dolai | Full Stack MERN Developer Portfolio",
    description:
        "Rahul Dolai is a Full Stack MERN Developer from India specializing in React, Node.js, MongoDB, and Next.js. Available for freelance web development and portfolio websites.",

    keywords: [
        "Rahul Dolai",
        "MERN Developer",
        "Rahul Software Developer",
        "Rahul Dolai Website",
        "Full Stack Developer",
        "React Developer India",
        "Freelance Web Developer",
        "Next.js Developer",
        "Portfolio Website Developer",
    ],

    authors: [{ name: "Rahul Dolai" }],
    openGraph: {
        title: "Rahul Dolai - Full Stack Developer",
        description:
            "Portfolio of Rahul Dolai. React, Next.js, Node.js, MongoDB developer.",
        url: "https://rahull.me",
        siteName: "Rahul Dolai Portfolio",
        images: [
            {
                url: "/profile.png",
                width: 1200,
                height: 630,
                alt: "Rahul Dolai Portfolio",
            },
        ],
        locale: "en_US",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${outfit.variable}  antialiased`}>
                {children}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(personSchema),
                    }}
                />
            </body>
        </html>
    );
}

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
    metadataBase: new URL("https://rahull.me"),

    title: {
        default: "Rahul Dolai | Web Developer",
        template: "%s | Rahul Dolai",
    },

    description:
        "Rahul Dolai is a Full Stack MERN Developer from India specializing in React, Next.js, Node.js, Express and MongoDB. Available for freelance projects, portfolio websites and business web applications.",

    keywords: [
        "Rahul Dolai",
        "Rahul Dolai developer",
        "MERN stack developer India",
        "Full stack developer portfolio",
        "React Next.js developer",
        "Freelance web developer India",
        "Next.js developer portfolio",
        "MongoDB Node.js developer",
    ],

    authors: [{ name: "Rahul Dolai", url: "https://rahull.me" }],
    creator: "Rahul Dolai",
    publisher: "Rahul Dolai",

    alternates: {
        canonical: "https://rahull.me",
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },

    icons: {
        // icon: "/favicon.ico",
        icon: "/favicon512.webp",
        shortcut: "/favicon-16x16.png",
        apple: "/apple-touch-icon.png",
    },

    openGraph: {
        title: "Rahul Dolai - Full Stack Developer",
        description:
            "Portfolio of Rahul Dolai. React, Next.js, Node.js, MongoDB developer.",
        url: "https://rahull.me",
        siteName: "Rahul Dolai Portfolio",
        images: [
            {
                url: "/opengraph-image.png",
                width: 1200,
                height: 630,
                alt: "Rahul Dolai Full Stack Developer Portfolio",
            },
        ],
        locale: "en_US",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Rahul Dolai - Full Stack Developer",
        description:
            "Full Stack MERN Developer building modern websites and applications.",
        images: ["/opengraph-image.png"],
        creator: "@rahuldolai004", // optional (remove if no twitter)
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

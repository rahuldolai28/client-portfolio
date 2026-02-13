export const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rahul Dolai",
    alternateName: "Rahul Dolai Developer",
    url: "https://www.rahull.me/",
    image: "https://www.rahull.me/favicon.ico",
    jobTitle: [
        "Software Developer",
        "Full Stack MERN Developer",
        "React Developer",
        "Node.js Developer",
        "Frontend Developer",
        "Backend Developer",
        "Freelance Web Developer",
    ],

    nationality: {
        "@type": "Country",
        name: "India",
    },
    address: {
        "@type": "kolkata, saltlake, sector 4",
        addressCountry: "India",
    },
    email: "mailto:rahuldolai004@gmail.com",
    worksFor: {
        "@type": "Organization",
        name: "Freelance",
    },

    sameAs: [
        "https://github.com/rahuldolai28",
        "https://x.com/rahuldolai004",
        "https://www.linkedin.com/in/rahul-dolai-7105962b6/",
        "https://www.instagram.com/rahul_k_3010",
        "https://www.facebook.com/rahuldolai3010",
    ],
    knowsAbout: [
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "Authentication (JWT)",
        "Website Deployment",
        "Responsive Web Design",
    ],
};

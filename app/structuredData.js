export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rahul Dolai",
  url: "https://www.rahull.me/",
  image: "https://www.rahull.me/rahul.webp",
  jobTitle: "Full Stack Developer",
  worksFor: {
    "@type": "Organization",
    name: "Freelance"
  },
  sameAs: [
    "https://github.com/yourgithub",
    "https://linkedin.com/in/yourlinkedin"
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "Web Development",
    "MERN Stack"
  ]
};

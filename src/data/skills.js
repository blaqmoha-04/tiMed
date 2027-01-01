const sprite = "/tiMed/assets/icons/technology-logos.svg";

export const skillCategories = [
  {
    id: "frontend-skills-title",
    title: "Frontend Development",
    summary:
      "Frontend Development: HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Tailwind CSS",
    items: [
      { name: "HTML5", icon: `${sprite}#html5` },
      { name: "CSS3", icon: `${sprite}#css3` },
      { name: "JavaScript", icon: `${sprite}#javascript` },
      { name: "TypeScript", icon: `${sprite}#typescript` },
      { name: "React", icon: `${sprite}#react` },
      { name: "Next.js", icon: `${sprite}#nextjs` },
      { name: "Tailwind CSS", icon: `${sprite}#tailwindcss` },
    ],
  },
  {
    id: "backend-skills-title",
    title: "Backend Development",
    summary:
      "Backend Development: Node.js, Express.js, PostgreSQL, REST APIs, Python, Flask",
    items: [
      { name: "Node.js", icon: `${sprite}#nodejs` },
      { name: "Express.js", icon: `${sprite}#express` },
      { name: "PostgreSQL", icon: `${sprite}#postgresql` },
      { name: "REST APIs", icon: `${sprite}#openapi` },
      { name: "Python", icon: `${sprite}#python` },
      { name: "Flask", icon: `${sprite}#flask` },
    ],
  },
  {
    id: "tools-skills-title",
    title: "Tools",
    summary:
      "Tools: Git, GitHub, GitHub Actions, Docker, Vercel, Render, Playwright",
    items: [
      { name: "Git", description: "Version control", icon: `${sprite}#git` },
      {
        name: "GitHub",
        description: "Code hosting and collaboration",
        icon: `${sprite}#github`,
      },
      {
        name: "GitHub Actions",
        description: "CI/CD automation",
        icon: `${sprite}#githubactions`,
      },
      {
        name: "Docker",
        description: "Containerisation",
        icon: `${sprite}#docker`,
      },
      {
        name: "Vercel",
        description: "Deployment and hosting",
        icon: `${sprite}#vercel`,
      },
      {
        name: "Render",
        description: "Cloud application hosting",
        icon: `${sprite}#render`,
      },
      {
        name: "Playwright",
        description: "Browser automation and end-to-end testing",
        icon: "/tiMed/assets/icons/playwright.svg#playwright",
      },
    ],
  },
];

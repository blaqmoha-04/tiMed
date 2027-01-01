export const projects = [
  {
    id: "qrqreator",
    title: "qrQreator",
    subtitle: "QR Code Design Studio",
    route: "/projects/qrqreator",
    visualClass: "visual-qrqreator",
    image: "/tiMed/assets/images/qrqreator-preview.png",
    imageAlt: "qrQreator website preview",
    homeImageAlt: "qrQreator QR code design studio preview",
    visualAriaLabel: "qrQreator landing page preview",
    metaDescription:
      "Project details for qrQreator, a browser-based QR code design studio.",
    summary:
      "A browser-based QR code design studio for creating and customising codes without an account.",
    description:
      "qrQreator is a QR code design studio that makes creating and customising QR codes simple. Users can choose what they want to share, personalise the appearance and download their finished designs without creating an account.",
    overview:
      "qrQreator is a browser-based QR code design studio that makes creating and customising QR codes simple. Users can choose what they want to share, personalise the appearance and download finished designs without creating an account.",
    note: "QR Code Design Studio · HTML, CSS and JavaScript",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://blaqmoha-04.github.io/qrQreator/",
    sourceUrl: "https://github.com/blaqmoha-04/qrQreator",
    whyBuilt: [
      "qrQreator is a project I built to explore a practical solution involving QR code creation. I wanted to work on something useful rather than simply build another project for practice.",
      "It also gave me an opportunity to improve my development skills by taking an idea, working through its implementation and learning from the challenges that came with building it.",
      "For me, qrQreator is both a practical project and part of my learning journey as a developer. It represents my interest in turning ideas into working applications and improving through hands-on experience.",
    ],
    problem:
      "People need a practical way to turn useful information into a scannable QR code while keeping the final design clear and recognisable.",
    approach:
      "The application keeps the process in the browser and presents a guided studio: choose a content type, enter the details, customise the QR code and download the result.",
    featuresHeading: "Main features",
    detailFeatures: [
      "12 QR content types",
      "Foreground and background colours",
      "Size and error correction",
      "Pattern and corner styles",
      "Custom logo uploads",
      "PNG and SVG downloads",
      "No account required",
    ],
    designAndDevelopment:
      "The interface is organised around a three-step studio flow: choose a QR type, add content and customise the design. The project is implemented as a static, browser-focused frontend with separate pages for the landing experience and studio.",
  },
  {
    id: "cvqreator",
    title: "cvQreator",
    subtitle: "Frontend-only CV builder",
    route: "/projects/cvqreator",
    visualClass: "visual-cvqreator",
    image: "/tiMed/assets/images/cvqreator-preview.png",
    imageAlt: "Screenshot of cvQreator's CV builder homepage",
    homeImageAlt: "cvQreator CV builder homepage preview",
    visualAriaLabel: "cvQreator homepage and CV preview",
    metaDescription:
      "Project details for cvQreator, a frontend-only CV builder.",
    summary: "A browser-based CV builder with six layouts and a live preview.",
    description:
      "A modern, frontend-only CV builder that lets users create, customise, preview and download professional CVs without registration.",
    overview:
      "A modern, frontend-only CV builder that allows users to create, customise, preview and download professional CVs without registration.",
    features: [
      "Six professional CV layouts and a live preview",
      "Customise, show, hide and reorder CV sections",
      "Data saved in the browser",
      "Print or save a CV as PDF",
    ],
    note: "Frontend application · HTML, CSS and JavaScript",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://blaqmoha-04.github.io/cvQreator/",
    sourceUrl: "https://github.com/blaqmoha-04/cvQreator",
    useActionButtons: true,
    whyBuilt: [
      "I got the idea for cvQreator from my own experience. I used to find it difficult to put together a good CV, and I realised that other people also struggle with organising their information and presenting their experience properly.",
      "I began thinking about how I could make that process easier. Rather than making people struggle with formatting and arranging everything themselves, I wanted to build a tool that could help them put their CVs together more conveniently.",
      "That idea became cvQreator. Building it gave me an opportunity to work on something practical while developing my skills and learning more about creating useful web applications.",
    ],
    featuresHeading: "Features",
    detailFeatures: [
      "Six professional CV layouts",
      "Live CV preview",
      "Customisable sections",
      "Show, hide and reorder sections",
      "Data saved in the browser",
      "Print or save a CV as PDF",
      "No account or registration required",
    ],
    showBackLink: true,
  },
];

export const projectsById = Object.fromEntries(
  projects.map((project) => [project.id, project])
);

import { GeometryField } from "../components/GeometryField";
import { usePageMeta } from "../hooks/usePageMeta";

export function AboutPage() {
  usePageMeta(
    "About — tiMed.dev",
    "About Sadik Tijani Mohammed, a web developer focused on accessible, responsive and useful websites."
  );

  return (
    <section className="page-intro about-intro geometry-surface">
      <div className="page-intro-inner">
        <h1 className="page-title">About Me</h1>
        <article className="about-story">
          <p>
            Hi, I&apos;m <strong>Sadik Tijani Mohammed</strong>, a web developer
            interested in how technology works and what people can build with
            it.
          </p>
          <p>
            My journey into web development started when I had the opportunity
            to join <strong>NiV</strong>, a social enterprise organisation in
            Northern Ghana that works to improve the economic opportunities
            available to young people.
          </p>
          <p>
            NiV creates opportunities through practical skills training,
            business incubation, mentorship and business support. One of its
            initiatives is the{" "}
            <strong>
              Skills Training and Economic Prosperity (STEP) Project
            </strong>
            , which helps young people gain practical skills they can use in
            employment and entrepreneurship.
          </p>
          <p>
            I became interested in web development through the{" "}
            <strong>Step to Code programme</strong>. That was where I got my
            first proper introduction to building websites. I learned the basics
            of HTML, CSS and JavaScript under the guidance of{" "}
            <strong>Mr. Nurudeen</strong>. Before then, I had an interest in
            technology, but the programme gave me a clearer idea of what I could
            actually do with it.
          </p>
          <p>
            After the programme, I continued learning on my own.{" "}
            <strong>The Odin Project</strong> has been one of the resources
            I&apos;ve found particularly useful. I also follow YouTube
            tutorials, read documentation and spend time experimenting with
            code. I don&apos;t just want to follow instructions and get
            something working; I want to understand why it works.
          </p>
          <p id="technologies">
            Most of my attention is currently on front-end development.
            I&apos;ve been working with HTML, CSS, JavaScript, TypeScript,
            React, Next.js and Tailwind CSS. I&apos;m also exploring the back
            end, including Node.js, Express.js, PostgreSQL and REST APIs.
          </p>
          <p>
            I enjoy taking an idea, breaking it down and gradually turning it
            into something that works. Some things take longer than expected,
            and sometimes I have to go back and figure out what went wrong.
            That&apos;s part of the process I&apos;m learning to appreciate.
          </p>
          <p>
            I know I still have a lot to learn, but that&apos;s what keeps me
            interested in software development. I enjoy building things,
            figuring out how they work and finding ways to improve them. I want
            to keep challenging myself, work on more meaningful projects and
            grow into a developer who can turn ideas into useful applications.
          </p>
        </article>
      </div>
      <GeometryField layoutIndex={3} />
    </section>
  );
}

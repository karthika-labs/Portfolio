import { useEffect, useState } from "react";
import Card from "./Card";
import { projects, miniProjects, dataProject } from "./Projects";
import { skillCategories } from "./Skills";
import { certificates, driveFolderLink } from "./Certificate";
import Experience from "./Experience.jsx";
import Contact from "./Contact";

const ROLES = [
  "Full Stack Developer (MERN)",
  "React & Node.js Engineer",
  "Automation Enthusiast",
];

// Small typewriter hook — cycles through ROLES with no extra dependencies.
function useTypewriter(words, typeSpeed = 70, deleteSpeed = 35, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length + 1)),
        typeSpeed
      );
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length - 1)),
        deleteSpeed
      );
    } else {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

function Prtfolio() {
  const typedRole = useTypewriter(ROLES);

  return (
    <>
      <div className="text-white ">
        {/* hero */}
        <div className="fixed top-0 w-full bg-black/70 backdrop-blur-md border-b border-white/10 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-wide">Karthika.dev</h1>

            <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
              <li className="hover:text-fuchsia-400 cursor-pointer transition">
                <a href="#about">About</a>
              </li>
              <li className="hover:text-fuchsia-400 cursor-pointer transition">
                <a href="#skills">Skills</a>
              </li>
              <li className="hover:text-fuchsia-400 cursor-pointer transition">
                <a href="#experience">Experience</a>
              </li>
              <li className="hover:text-fuchsia-400 cursor-pointer transition">
                <a href="#projects">Projects</a>
              </li>
              <li className="hover:text-fuchsia-400 cursor-pointer transition">
                <a href="#certificates">Certificates</a>
              </li>
              <li className="hover:text-fuchsia-400 cursor-pointer transition">
                <a href="#contact">Contact</a>
              </li>
            </ul>

            <a
              href="/KARTHIKA_K_FSD.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm bg-fuchsia-500 hover:bg-fuchsia-600 transition rounded-md font-medium"
            >
              Resume
            </a>
          </div>
        </div>
        {/* Main */}
        <div className="pt-28 px-6 ">
          {/* objective */}
          <div className="max-w-6xl mx-auto py-28 flex flex-col md:flex-row justify-items-center items-center gap-15">
            <div className="flex-1 space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Hi, I'm <span className="text-fuchsia-400">Karthika</span>
              </h1>

              <h2 className="text-2xl text-gray-400 h-8">
                <span className="text-fuchsia-400">{typedRole}</span>
                <span className="animate-pulse">|</span>
              </h2>

              <p className="text-gray-400 max-w-xl">
Full stack developer building web apps with React, Node.js, Express and MongoDB/MySQL, with JWT authentication and REST APIs. Also working in test automation at Volvo Group.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="px-6 py-3 bg-fuchsia-500 hover:bg-fuchsia-600 transition rounded-lg font-semibold"
                >
                  View Projects
                </a>

                <a
                  href="#contact"
                  className="px-6 py-3 border border-white/20 hover:border-fuchsia-400 transition rounded-lg font-semibold"
                >
                  Contact Me
                </a>

                <a
                  href="/KARTHIKA_K_FSD.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-white/20 hover:border-fuchsia-400 transition rounded-lg"
                >
                  View Resume
                </a>
              </div>
            </div>

            <div className="flex-1 flex justify-center">
              <img
                src="/Resume_photo.jpeg"
                alt="Portrait of Karthika Karthikeyan"
                className="w-64 h-64 object-cover rounded-full shadow-2xl ring-4 ring-fuchsia-500/30 animate-float"
              />
            </div>
          </div>
          {/* About */}
          <div id="about" className="max-w-6xl mx-auto  py-20">
            <h2 className="text-3xl  font-bold text-center mb-6">About Me</h2>

            <p className="text-gray-400 max-w-3xl mx-auto text-center mb-16">
              I'm a full stack developer with hands-on MERN experience, building web apps with authentication, REST APIs and MySQL/MongoDB databases. I'm currently a Graduate Apprentice Trainee at Volvo Group, working in test automation.
            </p>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400">
                <h3 className="text-xl font-semibold mb-4 text-fuchsia-400">
                  Frontend
                </h3>
                <p className="text-gray-400">
                  React.js, Redux Toolkit, Tailwind CSS, Bootstrap.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400">
                <h3 className="text-xl font-semibold mb-4 text-fuchsia-400">
                  Backend
                </h3>
                <p className="text-gray-400 ">
                  Node.js, Express.js, REST APIs, JWT Authentication.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400">
                <h3 className="text-xl font-semibold mb-4 text-fuchsia-400">
                  Databases
                </h3>
                <p className="text-gray-400">
                  MySQL and MongoDB.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400">
                <h3 className="text-xl font-semibold mb-4 text-fuchsia-400">
                  Automation & Tools
                </h3>
                <p className="text-gray-400">
                  Python, CANoe, CAPL, Git, GitHub, Postman.
                </p>
              </div>
            </div>
          </div>
          {/* skills */}
          <div id="skills" className="py-10 max-w-6xl mx-auto px-6 py-20">
            <h4 className="text-2xl font-bold mb-12 text-center">SKILLS</h4>

            <div className="space-y-14">
              {skillCategories.map((cat) => (
                <div key={cat.category}>
                  <h5 className="text-lg font-semibold text-fuchsia-400 mb-6">
                    {cat.category}
                  </h5>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
                    {cat.skills.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <div
                          key={skill.name}
                          className="flex flex-col items-center group"
                        >
                          <div
                            className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center
                                       justify-center group-hover:scale-110 group-hover:border-fuchsia-400
                                       transition-all duration-300"
                          >
                            <Icon size={30} style={{ color: skill.color }} />
                          </div>
                          <p className="mt-3 text-sm text-gray-400 group-hover:text-white transition text-center">
                            {skill.name}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* experience */}
          <Experience />
          {/* projects */}
          <div id="projects" className="max-w-7xl mx-auto px-6 py-20">
            <h4 className="text-2xl font-bold mb-8 text-center">PROJECTS</h4>
            <div className="grid  md:grid-cols-2 lg:grid-cols-3  justify-items-center gap-8 ">
              {projects.map((project) => (
                <Card key={project.id} project={project} />
              ))}
            </div>

            {/* Data analytics project */}
            <div className="mt-16 max-w-4xl mx-auto">
              <h5 className="text-lg font-semibold text-fuchsia-400 mb-6 text-center">
                Data Analytics Project
              </h5>
              <div className="bg-white/5 p-6 md:p-8 rounded-xl border border-white/10 hover:border-fuchsia-400 transition">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                  <h6 className="text-xl font-semibold">{dataProject.title}</h6>
                  <span className="text-xs px-2 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20">
                    {dataProject.tag}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-3">{dataProject.note}</p>
                <p className="text-gray-400 mb-4">{dataProject.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {dataProject.stacks.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-gray-300 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 flex-wrap">
                  {dataProject.demoLinks?.dashboard && (
                    <a
                      href={dataProject.demoLinks.dashboard}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 bg-fuchsia-500 hover:bg-fuchsia-600 transition rounded-lg font-semibold"
                    >
                      Live Dashboard
                    </a>
                  )}
                  <a
                    href={dataProject.sourceLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 border border-white/20 hover:border-fuchsia-400 transition rounded-lg font-semibold"
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </div>

            {/* Mini projects strip */}
            {miniProjects?.length > 0 && (
              <div className="mt-16">
                <h5 className="text-lg font-semibold text-fuchsia-400 mb-6 text-center">
                  Mini Projects
                </h5>
                <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  {miniProjects.map((mini) => (
                    <div
                      key={mini.id}
                      className="bg-white/5 p-5 rounded-xl border border-white/10 hover:border-fuchsia-400 transition"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h6 className="font-semibold">{mini.title}</h6>
                        <span className="text-xs px-2 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20">
                          {mini.stack}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400">{mini.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          {/* certificates */}

          <div id="certificates" className="py-18">
            <h2 className="text-3xl font-bold text-center mb-8">
              Certificates
            </h2>

            <div className="space-y-4 max-w-xl mx-auto">
              {certificates.map((cert, index) => (
                <div key={index} className="border-b pb-3">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fuchsia-400 font-semibold hover:underline"
                  >
                    {cert.title}
                  </a>
                  <p className="text-sm text-gray-500">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <a
                href={driveFolderLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                More Certificates
              </a>
            </div>
          </div>
          <div id="contact">
            <Contact></Contact>
          </div>
        </div>
      </div>
    </>
  );
}
export default Prtfolio;

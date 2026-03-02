import Card from "./Card";
import { projects } from "./Projects";
import { skills } from "./Skills";
import { certificates, driveFolderLink } from "./Certificate";
import Contact from "./Contact";
import { User } from "lucide-react";

function Prtfolio() {
  return (
    <>
      <div className="text-white ">
        {/* hero */}
        <div className="fixed top-0 w-full bg-black/70 backdrop-blur-md border-b border-white/10 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-wide">Karthika.dev</h1>

            <ul className="flex gap-8 text-sm font-medium text-gray-300">
              <li className="hover:text-fuchsia-400 cursor-pointer transition">
                <a href="#about">About</a>
              </li>
              <li className="hover:text-fuchsia-400 cursor-pointer transition">
                <a href="#skills">Skills</a>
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

              <h2 className="text-2xl text-gray-400">
                Full Stack Developer (MERN)
              </h2>

              <p className="text-gray-400 max-w-xl">
                I build scalable web applications with authentication, REST
                APIs, and responsive UI. Focused on clean architecture,
                efficient state management, and production-ready deployment.
              </p>

              <div className="flex gap-4">
                <a
                  href="#projects"
                  className="px-6 py-3 bg-fuchsia-500 hover:bg-fuchsia-600 transition rounded-lg font-semibold"
                >
                  View Projects
                </a>

                <a
                  href="/KARTHIKA_K_FSD.pdf"
                  className="px-6 py-3 border border-white/20 hover:border-fuchsia-400 transition rounded-lg"
                >
                  Download Resume
                </a>
              </div>
            </div>

            <div className="flex-1 flex justify-center">
              <img
                src="Resume_photo.jpeg"
                alt="Karthika"
                className="w-64 h-64 object-cover rounded-full shadow-2xl ring-4 ring-fuchsia-500/30"
              />
            </div>
          </div>
          {/* About */}
          <div id="about" className="max-w-6xl mx-auto  py-20">
            <h2 className="text-3xl  font-bold text-center mb-16">About Me</h2>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400">
                <h3 className="text-xl font-semibold mb-4 text-fuchsia-400">
                  Frontend
                </h3>
                <p className="text-gray-400">
                  React.js (Hooks), State Management, Tailwind CSS, Responsive
                  UI, API Integration, Protected Routes.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400">
                <h3 className="text-xl font-semibold mb-4 text-fuchsia-400">
                  Backend
                </h3>
                <p className="text-gray-400 ">
                  Node.js, Express.js, REST APIs, JWT Authentication,
                  Middleware, CRUD & Validation.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400">
                <h3 className="text-xl font-semibold mb-4 text-fuchsia-400">
                  Database
                </h3>
                <p className="text-gray-400">
                  MongoDB, Mongoose, Schema Design, Aggregation, Data
                  Relationships.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400">
                <h3 className="text-xl font-semibold mb-4 text-fuchsia-400">
                  Tools
                </h3>
                <p className="text-gray-400">
                  Git, GitHub, Postman, Deployment, .env Config, Debugging.
                </p>
              </div>
            </div>
          </div>
          {/* skills */}
          <div id="skills" className="py-10 max-w-7xl mx-auto px-6 py-20">
            <h4 className="text-2xl font-bold mb-8 text-center">SKILLS</h4>

            <div className="grid grid-cols-2 space-y-3 px-8 md:grid-cols-4 ">
              {skills.map((skill, index) => (
                <div key={index} className="flex flex-col items-center ">
                  {/* Circle */}
                  <div className="w-24 cursor-pointer h-24 rounded-full bg-gray-100 flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-300 border-3 hover:border-fuchsia-400">
                    <div
                      className="w-12 h-12"
                      dangerouslySetInnerHTML={{ __html: skill.logo }}
                    />
                  </div>

                  {/* Skill Name */}
                  <p className="mt-4 font-semibold text-gray-700">
                    {skill.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* projects */}
          <div id="projects" className="max-w-7xl mx-auto px-6 py-20">
            <h4 className="text-2xl font-bold mb-8 text-center">PROJECTS</h4>
            <div className="grid  md:grid-cols-2 lg:grid-cols-3  justify-items-center gap-8 ">
              {projects.map((project) => (
                <Card key={project.id} project={project} />
              ))}
            </div>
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

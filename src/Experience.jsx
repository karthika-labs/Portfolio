import { experience } from "./Experience";

export default function Experience() {
  return (
    <div id="experience" className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-center mb-16">Experience</h2>

      <div className="space-y-10">
        {experience.map((job, index) => (
          <div
            key={index}
            className="bg-white/5 p-8 rounded-xl border border-white/10 hover:border-fuchsia-400 transition duration-300"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <div>
                <h3 className="text-xl font-semibold">{job.role}</h3>
                <p className="text-fuchsia-400 font-medium">
                  {job.company} • {job.location}
                </p>
              </div>
              <span className="text-sm text-gray-400 whitespace-nowrap bg-white/5 px-3 py-1 rounded-full border border-white/10 self-start">
                {job.duration}
              </span>
            </div>

            {/* Responsibilities */}
            <ul className="list-disc list-inside space-y-2 text-gray-400 mb-6">
              {job.responsibilities.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            {/* Key contributions */}
            {job.contributions?.length > 0 && (
              <div className="grid sm:grid-cols-3 gap-3 mb-6">
                {job.contributions.map((c, i) => (
                  <div
                    key={i}
                    className="text-sm text-gray-200 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-lg px-4 py-3"
                  >
                    {c}
                  </div>
                ))}
              </div>
            )}

            {/* Tech used */}
            <div className="flex flex-wrap gap-2 mb-6">
              {job.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-gray-300 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Transferable skills note — keeps automotive work honestly framed */}
            {job.transferableSkills?.length > 0 && (
              <p className="text-sm text-gray-500 border-t border-white/10 pt-4">
                <span className="text-gray-400 font-medium">
                  Transferable to software engineering:{" "}
                </span>
                {job.transferableSkills.join(" · ")}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
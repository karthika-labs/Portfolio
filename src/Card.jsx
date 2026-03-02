function Card({ project }) {
  return (
    <div
      className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400
                    hover:shadow-2xl hover:scale-[1.02] transition duration-300 
                    flex flex-col h-full w-full"
    >
      {/* Image */}
      <div className="group relative  rounded-lg">
        <img
          className="transition duration-500 group-hover:scale-110"
          src={project.image}
          alt={project.title}
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>
      </div>

      {/* Title */}
      <h5 className="mt-6 mb-2 text-2xl font-semibold">{project.title}</h5>

      {/* Description */}
      <p className="mb-6 text-gray-400 flex-grow">{project.objective}</p>

      {/* Buttons */}
      <div className="flex gap-3 mt-auto">
        {/* Demo Dropdown */}
        <div className="relative group">
          <button
            className="px-4 py-2 bg-fuchsia-500 hover:bg-fuchsia-600 
                 transition rounded-md text-sm font-medium"
          >
            Live Demo
          </button>

          <div
            className="absolute z-50 left-0 top-full mt-2 w-40 bg-black border border-white/10 
                    rounded-md shadow-lg opacity-0 group-hover:opacity-100 
                    transition pointer-events-none group-hover:pointer-events-auto"
          >
            <a
              href={project.demoLinks?.frontend}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2 hover:bg-white/10 text-sm"
            >
              Frontend
            </a>
            {project.demoLinks?.backend && (
              <a
                href={project.demoLinks?.backend}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 hover:bg-white/10 text-sm"
              >
                Backend
              </a>
            )}
          </div>
        </div>

        {/* Code Dropdown */}
        <div className="relative group">
          <button
            className="px-4 py-2 border border-white/20 
                 hover:border-fuchsia-400 hover:text-fuchsia-400 
                 transition rounded-md text-sm font-medium"
          >
            Source Code
          </button>

          <div
            className="absolute z-50 left-0 top-full mt-2 w-40 bg-black border border-white/10 
                    rounded-md shadow-lg opacity-0 group-hover:opacity-100 
                    transition pointer-events-none group-hover:pointer-events-auto"
          >
            <a
              href={project.sourceLinks?.frontend}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2 hover:bg-white/10 text-sm"
            >
              Frontend
            </a>
            {project.sourceLinks?.backend && (
              <a
                href={project.sourceLinks?.backend}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 hover:bg-white/10 text-sm"
              >
                Backend
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;

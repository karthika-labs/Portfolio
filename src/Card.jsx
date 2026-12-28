import { useEffect, useRef, useState } from "react";

const PRIMARY_BTN =
  "px-4 py-2 bg-fuchsia-500 hover:bg-fuchsia-600 transition rounded-md text-sm font-medium";
const SECONDARY_BTN =
  "px-4 py-2 border border-white/20 hover:border-fuchsia-400 hover:text-fuchsia-400 transition rounded-md text-sm font-medium";
const DISABLED_BTN =
  "px-4 py-2 bg-white/5 text-gray-500 rounded-md text-sm font-medium cursor-not-allowed border border-white/5";

// Renders a Live Demo / Source Code control that adapts to how many links exist:
// - 0 links  -> disabled button (never a dead click)
// - 1 link   -> the button itself is the link (no dropdown needed)
// - 2+ links -> click-to-open dropdown (works on touch, keyboard, and mouse)
function LinkControl({ label, links, variant = "primary" }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const btnClass = variant === "primary" ? PRIMARY_BTN : SECONDARY_BTN;

  const entries = Object.entries(links || {}).filter(([, url]) => Boolean(url));

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  if (entries.length === 0) {
    return (
      <button
        disabled
        aria-disabled="true"
        title={`${label} not available yet`}
        className={DISABLED_BTN}
      >
        {label}
      </button>
    );
  }

  if (entries.length === 1) {
    const [, url] = entries[0];
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={btnClass}>
        {label}
      </a>
    );
  }

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={open}
        className={btnClass}
      >
        {label}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute z-50 left-0 top-full mt-2 w-40 bg-black border border-white/10 rounded-md shadow-lg"
        >
          {entries.map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 hover:bg-white/10 text-sm capitalize"
            >
              {key}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function Card({ project }) {
  return (
    <div
      className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fuchsia-400
                    hover:shadow-2xl hover:shadow-fuchsia-500/10 hover:scale-[1.02] transition duration-300
                    flex flex-col h-full w-full"
    >
      {/* Image (only when the project has a screenshot) */}
      {project.image && (
        <div className="group relative rounded-lg overflow-hidden">
          <img
            className="w-full h-48 object-cover transition duration-500 group-hover:scale-110"
            src={project.image}
            alt={`${project.title} preview`}
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>
        </div>
      )}

      {/* Title */}
      <h5 className="mt-6 mb-2 text-2xl font-semibold">{project.title}</h5>

      {/* Description */}
      <p className="mb-4 text-gray-400 flex-grow">{project.objective}</p>

      {/* Tech stack */}
      {project.stacks?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {project.stacks.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3 mt-auto flex-wrap">
        <LinkControl label="Live Demo" links={project.demoLinks} variant="primary" />
        <LinkControl label="Source Code" links={project.sourceLinks} variant="secondary" />
      </div>
    </div>
  );
}

export default Card;
import { FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";

const contactLinks = [
  {
    icon: MdEmail,
    label: "Email",
    value: "imkarthika.dev@gmail.com",
    href: "mailto:imkarthika.dev@gmail.com",
    external: false,
  },
  {
    icon: MdPhone,
    label: "Phone",
    value: "+91 93442 34671",
    href: "tel:+919344234671",
    external: false,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/karthika-k-dev",
    href: "https://www.linkedin.com/in/karthika-k-dev",
    external: true,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/karthika-labs",
    href: "https://github.com/karthika-labs?tab=repositories",
    external: true,
  },
  {
    icon: FaMapMarkerAlt,
    label: "Location",
    value: "Bengaluru, India",
    href: "https://www.google.com/maps/search/Bengaluru,+India",
    external: true,
  },
];

export default function Contact() {
  return (
    <div id="contact" className="py-20 text-center px-6">
      <h2 className="text-3xl font-bold mb-6">Let's Work Together</h2>

      <p className="text-gray-400 mb-12">Open to full-time opportunities.</p>

      <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-4">
        {contactLinks.map(({ icon: Icon, label, value, href, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={`${label}: ${value}`}
            className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-5 py-4
                       hover:border-fuchsia-400 hover:bg-fuchsia-500/10 transition text-left"
          >
            <span className="w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-full bg-white/10 text-xl">
              <Icon />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-wide text-gray-500">
                {label}
              </span>
              <span className="block text-sm text-gray-200 break-all">{value}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
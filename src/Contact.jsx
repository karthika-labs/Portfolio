import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Contact() {
  return (
    <div id="contact" className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-6">Let's Work Together</h2>

      <p className="text-gray-400 mb-12">Open to full-time opportunities.</p>

      <div className="flex justify-center gap-8 text-2xl">
        <a className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 hover:bg-fuchsia-500/30 transition">
          <MdEmail />
        </a>
        <a className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 hover:bg-fuchsia-500/30 transition">
          <FaLinkedin />
        </a>
        <a className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 hover:bg-fuchsia-500/30 transition">
          <FaGithub />
        </a>
        <a className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 hover:bg-fuchsia-500/30 transition">
          <FaWhatsapp />
        </a>
      </div>
    </div>
  );
}

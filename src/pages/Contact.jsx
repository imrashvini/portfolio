import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";

function Contact() {
  return (
    <section className="relative px-6 py-24 overflow-hidden flex justify-center items-center">

      {/* Background Image */}
      <div className="absolute inset-0 -z-20">
        <img
          src="./contactme.jpg"   
          alt="contact background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay (for readability) */}
      <div className="absolute inset-0 -z-10 bg-black/70"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black/80 via-gray-900/70 to-black/90"></div>

      {/* Glow Effect */}
      <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(circle_at_center,white,transparent_70%)]"></div>

      {/* Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-10 max-w-xl w-full text-center shadow-2xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
          Contact Me
        </h2>

        <p className="text-gray-300 mb-8">
          Feel free to reach out for collaborations, projects, or just a friendly hello 👋
        </p>

        {/* Contact Info */}
        <div className="space-y-4 text-left">

          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg hover:bg-white/10 transition">
            <FaEnvelope className="text-indigo-400 text-xl" />
            <span className="text-gray-200">ashvini@email.com</span>
          </div>

          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg hover:bg-white/10 transition">
            <FaPhoneAlt className="text-green-400 text-xl" />
            <span className="text-gray-200">9876543210</span>
          </div>

        </div>

        {/* Button */}
        <button className="mt-8 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition shadow-lg">
          Get in Touch
        </button>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-8 text-2xl">
          <a href="#" className="hover:text-blue-400 hover:scale-110 transition">
            <FaLinkedin />
          </a>
          <a href="#" className="hover:text-gray-300 hover:scale-110 transition">
            <FaGithub />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;
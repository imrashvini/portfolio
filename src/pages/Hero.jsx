import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative z-10">

            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img src="herosection.jpg" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/70"></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight"
                >
                    Hi, I'm{" "}
                    <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                        Ashvini
                    </span>
                </motion.h1>

                <p className="mt-4 text-lg md:text-xl text-gray-300 font-medium">
                    Software Developer | Servicenow Developer | Web Developer
                </p>

                {/* Buttons */}
                <div className="flex gap-4 mt-6 justify-center">
                    <button className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition shadow-lg">
                        View Work
                    </button>

                    <button className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition">
                        Contact
                    </button>
                </div>

                {/* ✅ Social Icons */}
                <div className="flex justify-center gap-6 mt-10">

                    {/* LinkedIn */}
                    <a
                        href="https://linkedin.com/in/yourprofile"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 
               text-3xl text-blue-400 shadow-lg 
               hover:scale-110 hover:bg-blue-500/20 hover:shadow-blue-500/40 
               transition duration-300"
                    >
                        <FaLinkedin />
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com/yourusername"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 
               text-3xl text-gray-300 shadow-lg 
               hover:scale-110 hover:bg-gray-500/20 hover:shadow-gray-500/40 
               transition duration-300"
                    >
                        <FaGithub />
                    </a>

                    {/* WhatsApp */}
                    <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 
               text-3xl text-green-400 shadow-lg 
               hover:scale-110 hover:bg-green-500/20 hover:shadow-green-500/40 
               transition duration-300"
                    >
                        <FaWhatsapp />
                    </a>

                </div>
            </div>

        </section>
    );
}

export default Hero;
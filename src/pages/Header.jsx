import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="fixed w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
            <div className="flex justify-between items-center px-6 md:px-16 py-4">
                <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-wide">
                    Ashvini Portfolio
                </h1>

                <nav className="hidden md:flex gap-8 text-gray-300">
                     <Link to="/" className="relative group">
                        Home
                        <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link to="/About" className="relative group transition">
                        About
                        <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link to="/Projects" className="relative group transition">
                        Projects
                        <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link to="/Experience" className="relative group transition">
                        Experience
                        <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link to="/education" className="relative group transition">
                        Education
                        <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    
                </nav>
                {/* Mobile Button */}
                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden text-center py-4 bg-black">
                    <a href="#" className="block py-2">Home</a>
                    <a href="#" className="block py-2">About</a>
                    <a href="#" className="block py-2">Projects</a>
                    <a href="#" className="block py-2">Experience</a>
                    <a href="#" className="block py-2">Education</a>
                </div>
            )}
        </header>
    );
}

export default Header;
import React from 'react'

const Aboutsection = () => {
    return (
    <section 
      id="about"   
      className="relative px-6 md:px-20 py-24 grid md:grid-cols-2 gap-10 items-center text-justify"
    >

      {/* LEFT CONTENT */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          About Me
        </h2>

        <p className="text-gray-300 leading-relaxed max-w-lg text-justify">
          I am a{" "}
          <span className="text-indigo-400 font-semibold">
            ServiceNow Developer
          </span>,{" "}
          <span className="text-indigo-400 font-semibold">
            Software Developer
          </span>{" "}
          and{" "}
          <span className="text-indigo-400 font-semibold">
            Web Developer
          </span>{" "}
          with a passion for building scalable and efficient digital solutions.
        </p>
      </div>

      {/* IMAGE */}
      <div className="relative group w-full max-w-sm mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-2xl blur-xl opacity-30"></div>

        <img
          src="https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg"
          alt="developer"
          className="relative w-full rounded-2xl"
        />
      </div>

    </section>
  );
}

export default Aboutsection
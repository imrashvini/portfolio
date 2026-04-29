function Educationsection() {
  return (
    <section className="relative px-6 md:px-20 py-24">

      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-gray-900 to-black"></div>

      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
        Education & Certifications
      </h2>

      {/* EDUCATION */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold mb-6 text-indigo-400">
          Academic Qualifications
        </h3>

        <div className="space-y-6">

          {/* Degree 1 */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
            <h4 className="text-lg font-semibold">
              Master of Computer Applications (MCA)
            </h4>
            <p className="text-gray-400 text-sm">
              Computer Applications
            </p>
            <p className="text-gray-400 text-sm">
              2023 - 2025
            </p>
            <p className="text-gray-500 text-sm">
              Savitribai Phule Pune University
            </p>
          </div>

          {/* Degree 2 */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
            <h4 className="text-lg font-semibold">
              Bachelor of Computer Science (BSc. CS)
            </h4>
            <p className="text-gray-400 text-sm">
              Computer Science 
            </p>
            <p className="text-gray-400 text-sm">
              2020 - 2023
            </p>
            <p className="text-gray-500 text-sm">
              Swami Ramanand Teerth Marathwada University
            </p>
          </div>

        </div>
      </div>

      {/* CERTIFICATIONS */}
      <div>
        <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
          Certifications
        </h3>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Certificate 1 */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
            <h4 className="font-semibold">
              ServiceNow Certified System Administrator
            </h4>
            <p className="text-gray-400 text-sm mt-2">
              ServiceNow Platform Certification demonstrating expertise in workflow automation and platform administration.
            </p>
          </div>

          {/* Certificate 2 */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
            <h4 className="font-semibold">
              Full Stack Web Development
            </h4>
            <p className="text-gray-400 text-sm mt-2">
              Certification covering HTML, CSS, JavaScript, React, and backend development fundamentals.
            </p>
          </div>

          {/* Certificate 3 */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
            <h4 className="font-semibold">
              Java Programming
            </h4>
            <p className="text-gray-400 text-sm mt-2">
              Certification in core Java programming including OOP concepts and application development.
            </p>
          </div>

          {/* Certificate 4 */}
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
            <h4 className="font-semibold">
              Python for Developers
            </h4>
            <p className="text-gray-400 text-sm mt-2">
              Certification focused on Python programming, scripting, and problem-solving techniques.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Educationsection;
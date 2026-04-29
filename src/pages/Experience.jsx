function Experience() {
  return (
    <section className="px-6 md:px-20 py-20">
      <h2 className="text-3xl font-bold text-center mb-10">
        Experience
      </h2>

      <div className="space-y-6">

        {/* Experience 1 */}
        <div className="bg-gray-900 p-4 rounded-lg">
          <h3 className="font-semibold">
            Full Stack Developer
          </h3>
          <p className="text-gray-400 text-sm">
            April 2026 - Present
          </p>
          <p className="text-gray-400 text-sm">
            IMR Tech Solutions
          </p>
        </div>

        {/* Experience 2 */}
        <div className="bg-gray-900 p-4 rounded-lg">
          <h3 className="font-semibold">
            Internship
          </h3>
          <p className="text-gray-400 text-sm">
            Oct 2025 - April 2026
          </p>
          <p className="text-gray-400 text-sm">
            IMR Tech Solutions
          </p>
        </div>

      </div>
    </section>
  );
}

export default Experience;
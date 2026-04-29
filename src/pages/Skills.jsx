function Skills() {
  return (
    <section className="px-6 md:px-20 py-20 text-center">
      <h2 className="text-3xl font-bold mb-10">
        Skills & Expertise
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Category 1 */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4 text-cyan-400">
            Development
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-gray-800 px-4 py-2 rounded-full">
              Full Stack
            </span>
            <span className="bg-gray-800 px-4 py-2 rounded-full">
              ServiceNow
            </span>
          </div>
        </div>

        {/* Category 2 */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4 text-cyan-400">
            Web Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-gray-800 px-4 py-2 rounded-full">HTML</span>
            <span className="bg-gray-800 px-4 py-2 rounded-full">CSS</span>
            <span className="bg-gray-800 px-4 py-2 rounded-full">JavaScript</span>
            <span className="bg-gray-800 px-4 py-2 rounded-full">Bootstrap</span>
          </div>
        </div>

        {/* Category 3 */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4 text-cyan-400">
            Programming
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-gray-800 px-4 py-2 rounded-full">Python</span>
            <span className="bg-gray-800 px-4 py-2 rounded-full">Java</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;
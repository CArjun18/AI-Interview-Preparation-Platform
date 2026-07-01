function Hero() {
  return (
    <section className="min-h-[90vh] bg-slate-900 text-white flex flex-col justify-center items-center px-6">

      <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium">
        🚀 AI Powered Interview Platform
      </span>

      <h1 className="text-5xl md:text-7xl font-bold text-center mt-6">
        Crack Technical Interviews
        <br />
        <span className="text-cyan-400">with AI</span>
      </h1>

      <p className="mt-6 text-gray-300 text-center text-lg max-w-3xl">
        Practice Coding, Resume Analysis, AI Mock Interviews,
        Company-wise Questions and Track your Progress
        in one powerful platform.
      </p>

      <div className="mt-10 flex gap-5">
        <button className="bg-cyan-500 hover:bg-cyan-600 px-7 py-3 rounded-xl font-semibold">
          Start Free
        </button>

        <button className="border border-cyan-500 px-7 py-3 rounded-xl hover:bg-cyan-500 hover:text-white transition">
          Watch Demo
        </button>
      </div>

      <div className="mt-16 flex gap-16 text-center">

        <div>
          <h2 className="text-4xl font-bold text-cyan-400">5000+</h2>
          <p className="text-gray-400">Students</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-cyan-400">12000+</h2>
          <p className="text-gray-400">Interviews</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-cyan-400">95%</h2>
          <p className="text-gray-400">Success Rate</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;
function Features() {
  return (
    <section className="bg-slate-950 text-white py-20 px-8">

      <h2 className="text-4xl font-bold text-center mb-14">
        Why Choose Our Platform?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
          <div className="text-5xl mb-4">📄</div>

          <h3 className="text-xl font-semibold mb-2">
            Resume Analysis
          </h3>

          <p className="text-gray-300">
            Get AI feedback on your resume instantly.
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
          <div className="text-5xl mb-4">🤖</div>

          <h3 className="text-xl font-semibold mb-2">
            AI Mock Interview
          </h3>

          <p className="text-gray-300">
            Practice interviews with an AI interviewer.
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
          <div className="text-5xl mb-4">💻</div>

          <h3 className="text-xl font-semibold mb-2">
            Coding Practice
          </h3>

          <p className="text-gray-300">
            Solve coding questions and improve your skills.
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
          <div className="text-5xl mb-4">📈</div>

          <h3 className="text-xl font-semibold mb-2">
            Progress Tracking
          </h3>

          <p className="text-gray-300">
            Track your learning journey and interview readiness.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Features;
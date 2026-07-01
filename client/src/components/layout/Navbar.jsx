function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 bg-slate-950 shadow-lg">

      <h1 className="text-2xl font-bold text-cyan-400">
        AI Interview
      </h1>

      <div className="flex gap-8 text-white">

        <a href="#">Home</a>

        <a href="#">Features</a>

        <a href="#">About</a>

        <a href="#">Contact</a>

      </div>

      <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg text-white font-semibold transition">
        Login
      </button>

    </nav>
  );
}

export default Navbar;
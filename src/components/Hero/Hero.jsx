import Navbar from "../Navbar/Navbar";

export default function Hero() {
  return (
    <>
      <section
        className="flex fade-section items-center justify-center h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900"
        id="home"
      >
        <div className="text-center px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
            Task Flow
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-6">
            Organize your tasks. Boost your productivity.
          </p>
          <a href="#plans" className="btn">
            Get Started
          </a>
        </div>
      </section>
    </>
  );
}

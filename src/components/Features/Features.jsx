export default function Features() {
  const features = [
    {
      icon: "fa-solid fa-bars-progress",
      title: "Simple Task Management",
      desc: "Easily create, update, and complete tasks with a clean interface.",
    },
    {
      icon: "fa-solid fa-users",
      title: "Team Collaboration",
      desc: "Work together with your team and assign tasks efficiently.",
    },
    {
      icon: "fa-solid fa-chart-line",
      title: "Track Progress",
      desc: "Stay on top of your productivity with clear progress tracking.",
    },
  ];
  return (
    <section className="container fade-section py-16 mt-4 px-4 md:scroll-mt-24" id="features">
      <div className="text-center mb-12">
        <h2 className="text-4xl text-gray-700 font-semibold relative inline-block after:content-[''] after:block after:w-16 after:h-1 after:bg-gradient-to-r after:from-gray-700 after:to-gray-500 after:mx-auto after:mt-2">
          Features
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="shadow-lg rounded-lg py-10 px-6 text-center hover:-translate-y-3 transition-transform duration-300"
          >
            <span className="inline-flex items-center justify-center p-5 bg-gray-700 text-white rounded-full mb-4 hover:text-gray-700 hover:border-4 hover:border-gray-700 hover:bg-transparent transition">
              <i className={`${feature.icon} text-3xl`}></i>
            </span>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-500">{feature.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

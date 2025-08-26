
export default function aFooter() {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white  py-8 mt-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col justify-between items-center gap-5">
          <div className="text-2xl font-bold">Task App</div>

          <div className="flex gap-6 text-xl">
            <a href="https://facebook.com" target="_blank">
              <i className="fab fa-facebook hover:text-yellow-300 hover:scale-125 duration-150 transition"></i>
            </a>
            <a href="https://twitter.com" target="_blank">
              <i className="fab fa-twitter hover:text-yellow-300 hover:scale-125 duration-150 transition"></i>
            </a>
            <a href="https://instagram.com" target="_blank">
              <i className="fab fa-instagram hover:text-yellow-300 hover:scale-125 duration-150 transition"></i>
            </a>
            <a href="https://linkedin.com" target="_blank">
              <i className="fab fa-linkedin hover:text-yellow-300 hover:scale-125 duration-150 transition"></i>
            </a>
          </div>
        </div>

        <div className="border-t border-white/20 my-6"></div>

        <div className="text-center text-sm opacity-80">
          © 2025 Task App. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

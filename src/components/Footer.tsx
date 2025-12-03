export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div
        className="
          max-w-6xl mx-auto px-4 
          grid grid-cols-1 md:grid-cols-3 gap-10
          text-center md:text-left
        "
      >
        {/* ------- Brand ------- */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold mb-3">AeroUI</h3>
          <p className="text-gray-300 max-w-xs">
            Clean and modern UI components for your next project.
          </p>
        </div>

        {/* ------- Links ------- */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="font-semibold mb-3">Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* ------- Contact ------- */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-gray-300">email@example.com</p>
          <p className="text-gray-300 mt-1">+1 234 567 890</p>
        </div>
      </div>

      {/* Bottom Text */}
      <p className="text-center text-gray-400 mt-28">
        © {new Date().getFullYear()} AeroUI. All rights reserved.
      </p>
    </footer>
  );
}

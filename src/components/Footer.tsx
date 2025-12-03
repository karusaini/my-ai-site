import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { icon: <Facebook />, href: "#" },
    { icon: <Twitter />, href: "#" },
    { icon: <Linkedin />, href: "#" },
    { icon: <Instagram />, href: "#" },
  ];

  return (
    <footer className="bg-black text-white py-12">
      <div
        className="
          max-w-6xl mx-auto px-4 
          grid grid-cols-1 md:grid-cols-3 gap-10
          text-center md:text-left
        "
      >
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold mb-3">AeroUI</h3>
          <p className="text-gray-300 max-w-xs">
            Clean and modern UI components for your next project.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start mt-6 md:mt-0">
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

        <div className="flex flex-col items-center md:items-end mt-6 md:mt-0">
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-gray-300">email@example.com</p>
          <p className="text-gray-300 mt-1">+1 234 567 890</p>

          <div className="flex gap-4 mt-4">
            {socialLinks.map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center text-gray-400 mt-12 md:mt-28">
        © {new Date().getFullYear()} AeroUI. All rights reserved.
      </p>
    </footer>
  );
}

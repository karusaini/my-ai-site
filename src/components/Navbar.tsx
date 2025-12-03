import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", href: "home" },
    { label: "Services", href: "services" },
    { label: "Contact", href: "contact" },
  ];

  // Smooth scroll function
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false); // Close mobile menu on click
    }
  };

  return (
    <nav className="w-full fixed top-0 z-50 backdrop-blur-md bg-white/80">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <h1 className="text-3xl font-extrabold tracking-tight bg-[#1E3A8A] hover:bg-[#1B2E70] text-transparent bg-clip-text">
          AeroUI
        </h1>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {links.map((link, i) => (
            <button
              key={i}
              onClick={() => handleScroll(link.href)}
              className="relative text-gray-700 hover:text-[#1B2E70] transition font-medium group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-[#1B2E70] transition-all group-hover:w-full"></span>
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden transition-transform duration-300"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? (
            <X className="transition-all duration-300 rotate-90" />
          ) : (
            <Menu className="transition-all duration-300 rotate-0" />
          )}
        </Button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/90 backdrop-blur-md px-6 py-6 rounded-b-xl shadow-lg flex flex-col items-center gap-4">
          {links.map((link, i) => (
            <button
              key={i}
              onClick={() => handleScroll(link.href)}
              className="text-gray-700 font-medium hover:text-black transition text-center"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

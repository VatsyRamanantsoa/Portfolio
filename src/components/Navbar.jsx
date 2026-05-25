import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("acceuil");
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Gestion du scroll du body quand le menu mobile est ouvert
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"; // Bloque le scroll
    } else {
      document.body.style.overflow = "unset"; // Réactive le scroll
    }
    return () => {
      document.body.style.overflow = "unset"; // Cleanup
    };
  }, [menuOpen]);

  // ✅ Gestion du scroll spy (section active)
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["acceuil", "apropos", "skills", "projets", "certification"];
      let currentSection = "acceuil";

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop - 100;
          if (window.scrollY >= top) {
            currentSection = section;
          }
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const navItemStyle = (section) =>
    `relative px-4 py-1 rounded-xl transition-all duration-300 cursor-pointer ${
      activeSection === section
        ? "text-indigo-400 font-semibold"
        : "text-gray-300 hover:text-white hover:bg-white/10"
    }`;

  const handleNavClick = (e, id) => {
    e.preventDefault();
    toggleMenu();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 shadow-lg bg-[#0f172a]/90 backdrop-blur-md border-b border-white/5">
        
        {/* Logo */}
        <h1 className="text-lg md:text-xl font-bold text-white tracking-tight">
          Vatsy Ramanantsoa
        </h1>

        {/* Menu Desktop */}
        <ul className="hidden md:flex gap-6 text-sm lg:text-base">
          {["acceuil", "apropos", "skills", "projets", "certification"].map((item) => (
            <li key={item} className={navItemStyle(item)}>
              <a href={`#${item}`} className="capitalize">
                {item === "acceuil" ? "Accueil" : item}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger Mobile */}
        <button 
          className="md:hidden text-gray-200 hover:text-white text-2xl p-2 z-50 relative"
          onClick={toggleMenu}
          aria-label="Menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Overlay Mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden flex flex-col">
          
          {/* Backdrop (Fond sombre) */}
          <div 
            className="absolute inset-0 bg-[#0f172a]/98 backdrop-blur-sm"
            onClick={toggleMenu}
          />

          {/* Contenu du Menu */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-6">
            
            {/* Bouton Fermer (X) */}
            <button
              onClick={toggleMenu}
              className="absolute top-6 right-6 p-3 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Fermer le menu"
            >
              <FaTimes size={24} />
            </button>

            {/* Liens de navigation */}
            <ul className="w-full max-w-sm space-y-3">
              {[
                { id: "acceuil", label: "Accueil" },
                { id: "apropos", label: "À propos" },
                { id: "skills", label: "Compétences" },
                { id: "projets", label: "Projets" },
                { id: "certification", label: "Certification" },
              ].map((item, index) => (
                <li
                  key={item.id}
                  className={`transform transition-all duration-300 ease-out ${
                    menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 75}ms` }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`block w-full py-4 px-6 rounded-2xl text-center text-xl font-medium transition-all duration-200 ${
                      activeSection === item.id
                        ? "bg-gradient-to-r from-indigo-600/40 to-cyan-500/40 text-white border border-indigo-500/50 shadow-lg shadow-indigo-500/20"
                        : "text-gray-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <span className="ml-2 inline-block w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            
          </div>
        </div>
      )}
    </>
  );
}
import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaArrowRight } from "react-icons/fa"; // N'oublie pas d'importer les icônes

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("acceuil");
  const [menuOpen, setMenuOpen] = useState(false); // ✅ état du menu mobile

  const toggleMenu = () => setMenuOpen(!menuOpen); // ✅ fonction pour ouvrir/fermer

  const navItemStyle = (section) =>
    `relative px-4 py-1 rounded-xl transition-all duration-300 cursor-pointer ${
      activeSection === section
        ? " text-indigo-600 underline underline-offset-8  decoration-2 decoration-current hover:text-indigo-800 "
        : "text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 hover:shadow-lg"
    }`;

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["acceuil", "apropos", "skills", "projets", "certification"];
      let currentSection = "acceuil";

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop - 80; // 80 pour la hauteur de la navbar
          if (window.scrollY >= top) {
            currentSection = section;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // déclenche une fois au chargement

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-32  lg:w-full z-50 flex justify-between items-center px-6 md:px-10 py-4 shadow-xl bg-[#0f172a]/80 backdrop-blur-md">
      {/* Logo */}
      <h1 className="text-xs md:text-base lg:text-xl font-bold text-white mask-radial-to-fuchsia-100">
        Vatsy Ramanantsoa
      </h1>

      {/* Menu Desktop */}
      <ul className="hidden md:flex gap-10 text-gray-300 md:text-base text-sm">
        <li className={navItemStyle("acceuil")}>
          <a href="#acceuil">Acceuil</a>
        </li>
        <li className={navItemStyle("apropos")}>
          <a href="#apropos">À propos</a>
        </li>
        <li className={navItemStyle("skills")}>
          <a href="#skills">Skills</a>
        </li>
        <li className={navItemStyle("projets")}>
          <a href="#projets">Projets</a>
        </li>
        <li className={navItemStyle("certification")}>
          <a href="#certification">Certification</a>
        </li>
      </ul>

      {/* Hamburger mobile */}
      <div className="md:hidden text-gray-300 text-xl cursor-pointer" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Menu mobile (overlay) */}
      {menuOpen && (
  <div
    className="fixed inset-0 z-40 md:hidden"
    role="dialog"
    aria-modal="true"
    aria-label="Menu de navigation"
  >
    {/* Backdrop avec fade + clic pour fermer */}
    <div
      className="absolute inset-0 bg-[#0f172a]/95 backdrop-blur-md animate-fadeIn"
      onClick={toggleMenu}
    />

    {/* Conteneur du menu */}
    <div className="relative h-full flex flex-col justify-center items-center px-6">
      {/* Bouton X en haut à droite */}
      <button
        onClick={toggleMenu}
        className="absolute top-6 right-6 text-gray-200 hover:text-white text-3xl font-bold z-50 transition-colors duration-200"
        aria-label="Fermer le menu"
      >
         <FaArrowRight size={20}/>
      </button>

      {/* Liens */}
      <ul className="w-full max-w-xs space-y-4">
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
              menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                toggleMenu();
                const section = document.getElementById(item.id);
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" }); // scroll rapide et fluide
                }
              }}
              className={`block w-full py-4 px-6 rounded-2xl text-center text-lg font-medium transition-all duration-200 active:scale-95 ${
                activeSection === item.id
                  ? "bg-gradient-to-r from-indigo-600/30 to-cyan-500/30 text-white border border-indigo-500/40 shadow-lg shadow-indigo-500/10"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="ml-2 inline-block w-2 h-2 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full animate-pulse" />
              )}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA en bas */}
      <div
        className="mt-8 opacity-0 animate-fadeInUp"
        style={{ animationDelay: "300ms", animationFillMode: "forwards" }}
      >
        <a
          href="#certification"
          onClick={(e) => {
            e.preventDefault();
            toggleMenu();
            const section = document.getElementById("certification");
            if (section) section.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 active:scale-95"
        >
          Me contacter →
        </a>
      </div>
    </div>
  </div>
)}


      {/* Menu mobile (overlay amélioré) */}

    </nav>
  );
}

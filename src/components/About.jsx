import { useState } from "react";
import { FaGraduationCap, FaAward } from "react-icons/fa";

const experiences = [
  {
    title: "Formation Java EE",
    date: "Février 2026",
    place: "ODC Fianarantsoa",
  },
  {
    title: "Formation  sur l'arhitecture du cloud",
    date: "Mai 2026",
    place: "ODC Fianarantsoa",
    tags: ["AWS"],
  },
  {
    title: "Formation Backend",
    date: "Septembre 2025",
    place: "ODC Fianarantsoa",
    tags: ["Node.js", "Express"],
  },
  {
    title: "Stage Développeur Web",
    date: "Juillet - Août 2025",
    place: "INSTAT Toliara",
    description: "Développement d'une application web de collecte de données",
    tags: ["Express.js", "React.js", "MySQL"],
  },
  {
    title: "Stage Développeur Web",
    date: " Août - Novembre 2026",
    place: "Préfecture Fianarantsoa",
    description:
      "Développement d'un système de contrôle de légalité pour les collectivités territoriales décentralisées",
    tags: ["Express.js", "React.js", "Postgres", "API Gemini"],
  },
];

const EXPERIENCES_PER_PAGE = 3;

export default function About() {
  const [expPage, setExpPage] = useState(0);

  const totalPages = Math.ceil(experiences.length / EXPERIENCES_PER_PAGE);
  const visibleExperiences = experiences.slice(
    expPage * EXPERIENCES_PER_PAGE,
    expPage * EXPERIENCES_PER_PAGE + EXPERIENCES_PER_PAGE
  );

  return (
    <section 
      id="apropos"
            className="min-h-screen flex items-center justify-center text-white py-20 px-4 md:px-8  relative overflow-hidden"

    >

      

      <div className="max-w-6xl mx-5 relative z-10 text-left  mt-8 lg:mr-45">

        {/* ===== TITRE ALIGNÉ À GAUCHE ===== */}
        <div className="mb-16">
          <h2 className="text-2xl lg:text-5xl md:text-4xl font-bold text-white leading-tight">
            À propos <span className="text-indigo-400">de moi</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mt-4 md:ml-0 sm:ml-0 rounded-full"></div>

          <p className="
          text-gray-300 
            text-sm  md:text-xl 
            
            mt-5"
            >
            Developpeur fullstack  par la création
            d’interfaces modernes, intuitives et performantes.
          </p>
         
          
        </div>

        {/* ===== GRID PRINCIPAL ===== */}
        <div className="grid max-w-90 ml-3 
                lg:grid-cols-2 md:min-w-200 
                lg:min-w-323 lg:min-h-130 
                lg:ml-2 gap-20 
                bg-slate-800/70 backdrop-blur-md 
                border border-white/10 
                rounded-2xl p-8 
                group-hover:scale-110 
                transition-transform duration-300">                       

          {/* ===== EDUCATION ===== */}
             <div className="lg:ml-5">
            
            {/* Card Header */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/5">
              <div className="p-3 rounded-2xl bg-indigo-500/40 text-indigo-400 ring-1 ring-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
                <FaGraduationCap size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Education</h3>
                
              </div>
            </div>

            {/* Timeline Content */}
            <div className="space-y-10">
              
              {/* Item 1 */}
              <div className="relative pl-6 border-l-2 border-indigo-500 hover:border-indigo-500 transition-colors duration-300">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start mb-2">
                  <h4 className="text-lg font-semibold text-white">Licence 3 en Informatique</h4>
                  <span className="text-xs font-mono text-indigo-400 bg-indigo-600/40 px-1 py-1 rounded ">2023 - 2024</span>
                </div>
                <p className="text-slate-300 text-sm font-medium tracking-wide">
                    EMIT <span className="mx-2 text-indigo-400">|</span> Fianarantsoa
                </p>
                <p className="text-slate-500 text-xs mt-1">Développement d'Application Internet & Intranet</p>
              </div>

              {/* Item 2 */}
              <div className="relative pl-6 border-l-2 border-indigo-500 hover:border-indigo-500 transition-colors duration-300">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
                
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start mb-1">
                  <h4 className="text-lg font-semibold text-white">Licence 2 en Informatique</h4>
                  <span className="text-xs font-mono text-indigo-400 bg-indigo-600/40 px-1 py-1 rounded">2024 - 2025</span>
                </div>
                <p className="text-slate-300 text-sm font-medium tracking-wide">
                    EMIT <span className="mx-2 text-indigo-400">|</span> Fianarantsoa
                  </p>
                <p className="text-slate-500 text-xs mt-1">Développement d'Application Internet & Intranet</p>
              </div>

              {/* Item 3 */}
              <div className="relative pl-6 border-l-2 border-indigo-500 hover:border-indigo-500 transition-colors duration-300">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
              
               <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start mb-1">
                <h4 className="text-lg font-semibold text-white">
                  Licence 1 en Informatique
                </h4>

                <span className="text-xs font-mono text-indigo-400 bg-indigo-600/40 px-1 py-1 rounded">
                  2023 - 2024
                </span>
              </div>

                <p className="mt-2 text-slate-300 text-sm font-medium tracking-wide">
                  EMIT <span className="mx-2 text-indigo-400">|</span> Fianarantsoa
                </p>
                <p className="text-slate-500 text-xs mt-1">Développement d'Application Internet & Intranet</p>


              </div>

            </div>
          </div>

          {/* ===== FORMATIONS ===== */}
           <div >
            
            {/* Card Header */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/5">
              <div className="p-3 rounded-2xl bg-cyan-600/40 text-cyan-400 ring-1 ring-cyan-500/20 group-hover:scale-110 transition-transform duration-300">
                <FaAward size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Expériences & Formations</h3>
               
              </div>
            </div>

            {/* Timeline Content */}
            <div className="space-y-10 min-h-[50px]">
              {visibleExperiences.map((exp, index) => (
                <div
                  key={`${exp.title}-${index}`}
                  className={`relative pl-6 border-l-2 hover:border-cyan-500 transition-colors duration-300 ${
                    exp.description ? "border-cyan-500/20" : "border-cyan-500/20"
                  }`}
                >
                  <span
                    className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500 ${
                      exp.description ? "shadow-[0_0_10px_rgba(6,182,212,0.5)]" : "opacity-70"
                    }`}
                  ></span>
                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start mb-1">
                    <h4 className="text-lg font-semibold text-white">{exp.title}</h4>
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">{exp.date}</span>
                  </div>
                  <p className="text-slate-300 text-sm font-medium">{exp.place}</p>
                  {exp.description && (
                    <p className="text-slate-500 text-xs mt-1 mb-2">{exp.description}</p>
                  )}
                  {exp.tags && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] uppercase tracking-wider text-slate-400 border border-slate-700 px-1.5 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* ===== PAGINATION ===== */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setExpPage((page) => Math.max(0, page - 1))}
                  disabled={expPage === 0}
                  aria-label="Page précédente"
                  className="px-3 py-1.5 rounded-lg text-sm font-medium text-cyan-400 border border-cyan-500/40 hover:bg-cyan-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  ‹ Précédent
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setExpPage(index)}
                      aria-label={`Page ${index + 1}`}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                        expPage === index
                          ? "bg-cyan-400 w-6"
                          : "bg-slate-600 hover:bg-slate-400"
                      }`}
                    ></button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setExpPage((page) => Math.min(totalPages - 1, page + 1))}
                  disabled={expPage === totalPages - 1}
                  aria-label="Page suivante"
                  className="px-3 py-1.5 rounded-lg text-sm font-medium text-cyan-400 border border-cyan-500/40 hover:bg-cyan-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Suivant ›
                </button>
              </div>
            )}
          </div>

        </div>

        

      </div>

      
    </section>
  )
}

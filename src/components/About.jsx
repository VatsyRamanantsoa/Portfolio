import { FaGraduationCap, FaAward } from "react-icons/fa";

export default function About() {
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
                shadow-lg 
                hover:shadow-indigo-500/20 
                hover:shadow-2xl
                transition-all duration-300">                       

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
            <div className="space-y-10">
              
              {/* Item 1 */}
              <div className="relative pl-6 min-h-18 border-l-2 border-cyan-500/20 hover:border-cyan-500 transition-colors duration-300">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></span>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start mb-1">
                  <h4 className="text-lg font-semibold text-white">Formation Java EE</h4>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">Février 2026</span>
                </div>
                <p className="text-slate-300 text-sm font-medium">ODC Fianarantsoa</p>
                 
              </div>

              {/* Item 2 */}
              <div className="relative pl-6 border-l-2 border-cyan-500/20 hover:border-cyan-500 transition-colors duration-300">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500/50"></span>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start mb-1">
                  <h4 className="text-lg font-semibold text-white">Formation Backend</h4>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">Septembre 2025</span>
                </div>
                <p className="text-slate-300 text-sm font-medium">ODC Fianarantsoa</p>
                <div className="flex gap-2 mt-2">
                   <span className="text-[10px] uppercase tracking-wider text-slate-400 border border-slate-700 px-1.5 py-0.5 rounded">Node.js</span>
                   <span className="text-[10px] uppercase tracking-wider text-slate-400 border border-slate-700 px-1.5 py-0.5 rounded">Express</span>
                </div>
              </div>
              <div className="relative pl-6 border-l-2 border-cyan-500/20 hover:border-cyan-500 transition-colors duration-300">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500/50"></span>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start mb-1">
                  <h4 className="text-lg font-semibold text-white">Formation  sur l'arhitecture du cloud</h4>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">Mai 2026</span>
                </div>
                <p className="text-slate-300 text-sm font-medium">ODC Fianarantsoa</p>
                <div className="flex gap-2 mt-2">
                   <span className="text-[10px] uppercase tracking-wider text-slate-400 border border-slate-700 px-1.5 py-0.5 rounded">AWS</span>
                   
                </div>
              </div>

              {/* Item 3 */}
             {/* Item 3 */}
          <div className="relative pl-6 border-l-2 border-cyan-500/20 hover:border-cyan-500 transition-colors duration-300">
            <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500/30"></span>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start mb-1">
              <h4 className="text-lg font-semibold text-white">Stage Développeur Web</h4>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">Juillet - Août 2025</span>
            </div>
            <p className="text-slate-300 text-sm font-medium">INSTAT Toliara</p>
            <p className="text-slate-500 text-xs mt-1 mb-2">
              Développement d'une application web de collecte de données
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="text-xs bg-slate-800 text-cyan-300 px-2 py-1 rounded-md border border-slate-700">Express.js</span>
              <span className="text-xs bg-slate-800 text-cyan-300 px-2 py-1 rounded-md border border-slate-700">React.js</span>
              <span className="text-xs bg-slate-800 text-cyan-300 px-2 py-1 rounded-md border border-slate-700">MySQL</span>
            </div>

            {/* Lien Certification */}

</div>


            </div>
          </div>

        </div>

        
        

      </div>

      
    </section>
  )
}





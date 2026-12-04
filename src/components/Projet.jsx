import { FaGraduationCap, FaAward, FaExternalLinkAlt } from "react-icons/fa";
import ideaPage from "../assets/IDEA.png";
import Portfolio from "../assets/portfolio.png";
import EtatCivil from "../assets/EC.png";
import Cyber from "../assets/cyber.png";
import ContôleLegalité from "../assets/ContôleLegalité.png";
import Skillshare from "../assets/skillshare.png";
const projects = [
  {
    id: 1,
    title: "Project-IDEA",
    description: "Siteweb générateur d'idée de projet assisté par IA  pour les développeurs.",
    image: ideaPage,
    technologies: ["React", "Tailwind CSS", "Supabase (BaaS)", "Springboot", "Hibernate", "Mistral AI"],
    demoUrl: "https://projet-idea.vercel.app",
    type: "demo"
  },
  {
    id: 2,
    title: "CyberManagerPro",
    description: "Application tout-en-un pour automatiser la gestion des sessions, la facturation, le stock et les rapports.",
    image: Cyber,
    technologies: ["React", "Express", "Sequelize","Mysql","Tailwind CSS"],
    
  },
  
  
  {
    id: 3,
    title: "Etat Civil",
    description: "Application pour la collecte de données de l'état civil de l'INSTAT.",
    image: EtatCivil,
    technologies: ["React", "Express", "Sequelize","Mysql","Bootstrap 5"]

  },

  
  {
    id: 4,
    title: "Mon portfolio",
    image: Portfolio,
    technologies: ["React", "Tailwind CSS"],
    demoUrl: "https://github.com/VatsyRamanantsoa/Portfolio.git",
    type: "code"
  },

  {
    id: 5,
    title: "CDL",
    description: "Système informatisé pour le contrôle de Légalité  des Colléctivité Territorial Décentralié au sein de la Préfecture de Fianarantsoa.",
    image: ContôleLegalité,
    technologies: ["React", "Express", "Sequelize","Postgres","Tailwind CSS", "API Gemini"]

  },
  /* ---------------------------------------------------------
     NOUVEAU PROJET : copie ce bloc, colle-le ci-dessus et
     change seulement le contenu (rien d'autre à toucher).
     - image : ajoute ton image dans src/assets/ et importe-la
       en haut du fichier (ex: import MonImage from "../assets/mon.png")
     - demoUrl : lien du site ou du dépôt GitHub
     - type : "demo" (bouton Demo) ou "code" (bouton Code)
     - sans demoUrl, pas de bouton affiché
  --------------------------------------------------------- */
  {
    id: 7,
    title: "Skillshare",
    description: "Application web de partage de compétences.",
    image: Skillshare,
    technologies: ["Laravel", "Tailwind CSS" , "Postgres"],
    type: "demo"
  }
];

export default function Projet() {
  return (
    <section 
      id="projets"
      className="min-h-screen  py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold  text-white mb-16">
          Mes Projets
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className=" rounded-2xl  group
              border border-white/10 
                rounded-2xl 
                bg-slate-800/70 backdrop-blur-md  
                "
            >

              {/* Image du projet */}
              <div className="relative h-48  ">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full rounded-t-2xl "
                />
                <div className="absolute inset-0  bg-opacity-20 group-hover:bg-opacity-40 transition-all duration-300"></div>
                
                {/* Overlay avec bouton de démo - visible au hover */}
                {project.demoUrl && (
                  <div className="relative left-35 -top-14 inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a 
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-slate-900 px-4 py-2 rounded-full font-semibold flex items-center gap-2 hover:bg-purple-500 hover:text-white transition-all duration-200 transform hover:scale-110 shadow-lg"
                    >
                      {project.type === "code" ? "Code":"Demo"}<FaExternalLinkAlt  />
                    </a>
                  </div>
                )}
              </div>
              
              {/* Contenu */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 text-xs font-medium text-cyan-400 bg-transparent border border-cyan-400 rounded-full hover:bg-cyan-400 hover:text-slate-900 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
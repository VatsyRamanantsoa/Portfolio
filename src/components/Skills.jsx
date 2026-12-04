import { 
  FaCode, 
  FaLaptopCode, 
  FaServer, 
  FaTools,
  FaJs,
  FaPython,
  FaJava,
  FaPhp,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaHtml5,
  FaCss3,
  FaCloud,
  FaWind
} from "react-icons/fa";
import { 
  SiTypescript, 
  SiSpringboot, 
  SiLaravel, 
  SiRedis, 
  SiApachekafka,
  SiMeilisearch
} from "react-icons/si";

import { SiExpress, SiFastapi, SiAngular } from "react-icons/si";

export default function Skills() {
  const skillsData = [
    {
      title: "Langages de programmation",
      icon: <FaCode size={24} />,
      technologies: [
        { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
        { name: "Python", icon: <FaPython className="text-blue-300" /> },
        { name: "Java", icon: <FaJava className="text-orange-500" /> },
        { name: "PHP", icon: <FaPhp className="text-purple-400" /> },
      ],
      description: "JavaScript (ES6+), Python, Java et PHP. Solide compréhension des concepts avancés : POO, programmation fonctionnelle, structures de données et algorithmes.",
      gradient: "from-blue-500/20 to-indigo-500/20",
      borderColor: "border-white/10 ",
    },
    {
      title: "Frontend Development",
      icon: <FaLaptopCode size={24} />,
      technologies: [            
        { name: "HTML", icon: <FaHtml5 className="text-[#E34F26]" /> },
        { name: "CSS",  icon: <FaCss3 className="text-[#1572B6]" /> },
        { name: "React", icon: <FaReact className="text-cyan-400" /> },   
        { name: "Tailwind CSS", icon: <FaWind className="text-[#38BDF8]" /> },
      ],
      description: "React.js. Création d'interfaces modernes, réactives et modulaires avec gestion d'état, routing et architecture propre.",
      gradient: "from-cyan-500/20 to-blue-500/20",
      borderColor: "border-white/10 ",
    },
    {
      title: "Backend Development",
      icon: <FaServer size={24} />,
      technologies: [
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
        { name: "Express", icon: <SiExpress className="text-gray-400" /> },
        { name: "Spring Boot", icon: <SiSpringboot className="text-green-400" /> },
        { name: "Laravel", icon: <SiLaravel className="text-red-400" /> },
        
      ],
      description: "Node.js (Express), Spring Boot. Laravel, Conception d'API REST sécurisées, authentification, validation des données et architecture Clean.",
      gradient: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-white/10 ",
    },
    {
      title: "Outils",
      icon: <FaTools size={24} />,
      technologies: [
        { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
        { name: "Github", icon: <FaGithub className="text-gray-300" /> },
        { name: "Figma", icon: <FaFigma className="text-purple-500" /> },
        { name: "AWS", icon: <FaCloud className="text-[#FF9900] dark:text-orange-400" /> },

       
      ],
      description: " Git, Github. gestion de version, Figma, Amazon Web Service, communication asynchrone et optimisation des performances.",
      gradient: "from-orange-500/20 to-red-500/20",
      borderColor: "border-white/10 ",
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center text-white py-20 px-4 md:px-8  relative overflow-hidden"
    >
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-[128px] -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[128px] -z-10"></div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* ===== TITRE ===== */}
        <div className="mb-16 text-left">
          
          <h2 className="text-2xl lg:text-5xl md:text-4xl font-bold text-white leading-tight">
            Skills
          </h2>
         <p className="text-gray-300 
            text-sm  md:text-xl 
            md:max-w-xl
            mt-5" >

            Technologies et outils que j'utilise pour créer des applications performantes
          </p>
        </div>

        {/* ===== GRID DES COMPÉTENCES ===== */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {skillsData.map((category, index) => (
            <div
              key={index}
              className={`
                group relative
                bg-slate-800/70
                backdrop-blur-xl
                border ${category.borderColor}
                rounded-3xl p-6 md:p-8
                
                transition-all duration-300
              `}
            >
              {/* Header avec icône et titre */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`
                  p-3 rounded-2xl 
                  bg-white/10 
                  backdrop-blur-md
                  border border-white/20
                  text-white
                  group-hover:scale-110 
                  transition-transform duration-300
                `}>
                  {category.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  {category.title}
                </h3>
              </div>

              {/* Badges des technologies */}
              <div className="flex flex-wrap gap-2 mb-6">
                {category.technologies.map((tech, techIndex) => (
                  <div
                    key={techIndex}
                    className="
                      flex items-center gap-2
                      px-3 py-1.5
                      bg-slate-700/60
                      hover:shadow-2xl
                      hover:-translate-y-1
                      rounded-full
                      text-white/80
                      
                      text-sm font-medium
                      transition-all duration-300
                      hover:shadow-lg
                      hover:scale-105
                      cursor-default
                      hover:text-white
                    "
                  >
                    <span className="text-lg">{tech.icon}</span>
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="
                p-4
                bg-slate-900/50
                backdrop-blur-md
                rounded-2xl
                border border-white/10
              ">
                <p className="text-gray-300 text-sm leading-relaxed">
                  {category.description}
                </p>
              </div>

              {/* Effet de brillance au hover */}
              <div className="
                absolute inset-0 
                rounded-3xl 
                opacity-0 
                group-hover:opacity-100 
                transition-opacity duration-500 
                pointer-events-none
                bg-gradient-to-br from-white/5 to-transparent
              "></div>
            </div>
          ))}
        </div>

       
       
      </div>
    </section>
  );
}
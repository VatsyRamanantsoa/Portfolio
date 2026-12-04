import { FaPhone, FaMapMarker, FaEnvelope, FaMapMarked, FaMapMarkedAlt, FaMagento, FaMailchimp, FaPaperPlane, FaLinkedin, FaGithub, FaFacebook } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";
import Cert_1fc5e2588f1e from "../assets/Certificat.png"; // Ajustez le chemin selon votre structure
import Formation1 from "../assets/CertificatODC1.png" ; // Ajustez le chemin selon votre structure


const certificatesData = [
    {
        title: "JavaScript (Intermédiaire)",
        from: "HackerRank",
        date: "Mar 2026",
        link: "https://www.hackerrank.com/certificates/1fc5e2588f1e",
        img: Cert_1fc5e2588f1e
    },
    /* ---------------------------------------------------------
       NOUVELLE CERTIFICATION : copie ce bloc, colle-le ci-dessus
       et change seulement le contenu (rien d'autre à toucher).
       - img : ajoute l'image du certificat dans src/assets/ et
         importe-la en haut du fichier
           (ex: import Cert_New from "../assets/mon-cert.png")
       - link : lien de vérification du certificat
    --------------------------------------------------------- */
    {
        title: "L'architecture, le fonctionnement et les usages du cloud",
        from: "Orange Digital Club Fianarantsoa ",
        date: "Mai 2026",
        link: "certificats/FormationCloud.pdf",
        img: Formation1
    },
];

export default function Certification() {
  return (
    <section 
      id="certification"
      className="min-h-screen flex flex-col  py-20 px-4 sm:px-6 lg:px-8 "
    >
      <div className="max-w-7xl mx-auto flex-1">
        <h1 className="section-title text-4xl md:text-5xl font-bold  text-white mb-16">
          CERTIFICATION 
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {
            certificatesData.map((certificate, index) => {
              return (
                <div key={index} className="group p-5 bg-black/30 rounded-xl border border-white/10 hover:border-cyan-500/30 transition-all duration-300">
                  <div className="relative mb-7">
                    <img
                      src={certificate.img}
                      alt={certificate.title}
                      className="relative shadow-2xl shadow-gray-900 w-full h-auto rounded-lg"
                    />
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-0 right-0 flex items-center justify-center 
                      rounded-full px-3 py-1 bg-gray-800 shadow-md text-white translate-y-[-20px]
                      md:opacity-0 md:translate-y-0 translate-x-[-12px]
                      transition-all duration-300
                      group-hover:opacity-100
                      sm:group-hover:translate-y-[-20px]
                      group/item hover:bg-cyan-600"
                    >
                      <span className="font-bold text-sm max-w-0 max-lg:mx-2 max-lg:max-w-full overflow-hidden whitespace-nowrap transition-all duration-300 group-hover/item:mx-2 group-hover/item:max-w-[120px]">Vérifié</span>
                      <FaCircleCheck className="text-teal-500 ml-1" size={17} />
                    </a>
                  </div>
                  <h2 className="text-white font-extrabold text-[19px] mb-2">{certificate.title}</h2>
                  <h2 className="text-slate-400 text-sm">
                    <span className="text-white font-extrabold">{certificate.from}</span> - <span>{certificate.date}</span>
                  </h2>
                </div>
              );
            })
          }
        </div>
      </div>

       <footer className=" -mb-10 ">
        <div className="max-w-4xl mx-auto relative top-5  px-4 border border-white/10 rounded-2xl py-4 flex flex-col items-center gap-4">
          {/* Social Links */}
        

          {/* Copyright */}
          <p className="text-xs sm:text-sm md:text-base text-slate-500 
                        flex flex-wrap justify-center items-center gap-2">
            <span className="opacity-70">©</span>
            <span className="font-medium text-slate-400">2026</span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <a 
              href="mailto:vatsyramanantsogg@gmail.com" 
              className="hover:text-cyan-400 transition-colors duration-200 
                        hover:underline decoration-cyan-500/50 underline-offset-4"
            >
              vatsyramanantsogg@gmail.com
            </a>
            <span className="text-slate-600">•</span>
            <span className="font-medium text-slate-300">VatsyRamanantsoa</span>
          </p>

          
        </div>
      </footer>
    </section>
  );
}
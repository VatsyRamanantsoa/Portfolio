import { FaWhatsapp } from "react-icons/fa6";
import profile from "../assets/Profil-SB.png";
import { FaDownload, FaGithub, FaFacebook, FaLinkedin } from "react-icons/fa";

const iconStyle =
  "p-3 bg-blue-600/20 text-xl rounded-full transition-all duration-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 hover:shadow-lg cursor-pointer";

export default function Hero() {
  return (
    <section
      id="acceuil"
      className="
        relative 
        flex flex-col lg:flex-row md:flex-row
        items-center 
        justify-center 
        md:px-5 lg:px-20 
        py-15 md:py-10 lg:py-60
        gap-5 md:gap-30  lg:gap-96 
        md:-mt-70 lg:mt-0
        w-full
        min-h-screen
        overflow-hidden
      "
    >
      {/* Texte */}
      <div className="
        space-y-6 lg:space-y-10
        max-w-lg  md:max-w-xl lg:max-w-3xl  
        text-center md:text-left 
        order-2 md:order-1">

        <h2 className="text-2xl  lg:text-5xl md:text-4xl font-bold text-white leading-tight">
          Bonjour, je suis <br />
          <span className="text-indigo-400 px-8 whitespace-nowrap">
            Vatsy Notahiana
          </span>
        </h2>

        <p className="
          text-gray-300 
            text-sm  md:text-xl 
            
            mt-5
            ">
          Développeur Web fullstack passionné par la création
          d'interfaces modernes et performantes.
        </p>

        <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
          <a href="/Vatsy-CV.pdf" download="CV-Vatsy.pdf">
            <button 
          className="
            group relative
            bg-indigo-600 text-white
            px-6 py-3 rounded-xl
            font-semibold
            transition-all duration-300
            hover:text-white
            hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600
            hover:shadow-lg
            flex items-center justify-center
            overflow-hidden
          ">
          

          <FaDownload className="mr-2 group-hover:-translate-y-1 transition-transform" />
          Télécharger mon CV
        </button>
          </a>

        

        </div>

        {/* Réseaux sociaux */}
        <div className="  
          flex justify-center 
          md:justify-start 
          space-x-6 md:space-x-10 
          md:relative md:top-50 md:left-80 
          lg:top-50 lg:left-155 
           text-white">
          <a href="https://github.com/VatsyRamanantsoa" target="_blank" rel="noopener noreferrer" className={iconStyle}>
            <FaGithub size={22} />
          </a>
          <a href="" target="_blank" rel="noopener noreferrer" className={iconStyle}>
            <FaLinkedin size={22} />
          </a>
          <a href="https://www.facebook.com/vatsy.ramanantsoa.9/" target="_blank" rel="noopener noreferrer" className={iconStyle}>
            <FaFacebook size={22} />
          </a>
          <a href="https://wa.me/261349988809" target="_blank" rel="noopener noreferrer" className={iconStyle}>
            <FaWhatsapp size={22} />
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="relative flex items-left justify-center  order-1 md:order-1 lg:order-1 ">
        
        

        <img
          src={profile}
          alt="profil"
          className="
            relative z-10 
            w-30  h-34 lg:min-w-80 lg:min-h-100 
            md:min-w-60 md:min-h-70 
            rounded-full 
            object-contain 
            border-4 border-slate-900
            shadow-[0_0_40px_rgba(99,102,241,0.3)] 
            hover:shadow-[0_0_60px_rgba(99,102,241,0.5)] 
            hover:scale-105 
            transition-all duration-500 ease-in-out
            bg-gradient-to-br from-indigo-600/20 to-cyan-600/10
            backdrop-blur-sm
          "
        />
      </div>
    </section>
  );
}

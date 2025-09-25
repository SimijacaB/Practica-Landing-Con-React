import React from "react";
import Personaje from "../../assets/Personaje.png";
import Logo from "../../assets/Logo.png";
import { motion } from "framer-motion";
import { slideUp, slideInFromSide } from "../../utility/animacion";

const Hero = () => {
  return (
    <section className="mt-36">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="p-5 sm:p-10 md:p-15 lg:p-30 xl:p-35">
          <motion.img
            variants={slideUp(0.2)}
            initial="initial"
            animate="animate"
            exit="exit"
            src={Logo}
            alt="Logo del juego"
          />

          <motion.p
            className="py-12 text-white"
            variants={slideUp(0.3)}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            ✨ Bienvenido a Magic Quest ✨ Adéntrate en un mundo lleno de
            misterios, hechizos y criaturas mágicas. Embárcate en una aventura
            épica donde cada decisión forja tu destino. 🔮 Explora reinos
            encantados ⚔️ Enfrenta desafíos y enemigos únicos 🪄 Descubre el
            poder de la magia ¿Estás listo para comenzar tu misión?
          </motion.p>

          <motion.div 
          className="flex justify-center gap-4"
          variants={slideUp(1)}
          initial="initial"
          animate="animate"
          exit="exit"
          >
            <a className="bg-purple-600 py-2 px-8 rounded-3xl text-white hover:bg-purple-700 transition-all duration-300 items-center cursor-pointer">
              Jugar ahora
              <i className="bi bi-controller text-xl ml-2"></i>
            </a>

            <a className="text-white flex items-center cursor-pointer">
              Ver GamePlay
              <i className="bi bi-youtube text-xl ml-2"></i>
            </a>
          </motion.div>
        </div>

        <div>
          <motion.img
            className="p-10 sm:p-10 md:p-15 lg:p-30 xl:p-35"
            variants={slideInFromSide("right", 0.4)}
            initial="initial"
            animate="animate"
            exit="exit"
            src={Personaje}
            alt="Personaje del juego"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;

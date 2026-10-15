
import { Mail } from "lucide-react";
import { motion } from "framer-motion";
import img from '../../src/myImage/img.jpeg';

const headerPhoto = "/header-profile.jpg";

const Home = () => {
  return (
    <section id="Home" className="min-h-screen flex flex-col-reverse md:flex-row justify-center items-center px-6 pt-24 md:pt-0">
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9 }}
        className="text-center md:text-left max-w-2xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Bonjour,<br />
          je suis <span className="text-accent">Hldev</span>
        </h1>

        <p className="my-8 text-lg md:text-xl text-base-content/80">
          Je suis un développeur fullstack<br />
          Expérience de haut niveau en conception et développement web, produisant un travail de qualité.
        </p>

        <motion.a
          href="mailto:hernandezlontsi55@gmail.com" 
          className="btn btn-accent btn-lg shadow-xl"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Mail className="w-6 h-6" />
          Contactez-moi
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        <motion.img
          src={headerPhoto}
          alt="Lucdev"
          className="w-80 h-80 md:w-96 md:h-96 object-cover border-8 border-accent shadow-2xl"
          style={{ borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%" }}
          whileHover={{ scale: 1.05, rotate: 3 }}
          transition={{ type: "spring", stiffness: 200 }}
          onError={(event) => {
            event.currentTarget.src = img;
          }}
        />
      </motion.div>
    </section>
  );
};

export default Home;
// About.tsx
import Title from "./Title";
import { motion } from "framer-motion";
import img from '../myImage/IMG_0621-ClipSnap.png';
import { Code2, Server, Paintbrush } from "lucide-react";

const aboutSections = [
  { title: "Développeur Frontend", icon: <Code2 className="w-10 h-10 text-accent" />, desc: "Je suis un développeur frontend avec une bonne expérience." },
  { title: "Développeur Backend", icon: <Server className="w-10 h-10 text-accent" />, desc: "Je maîtrise les bases du développement backend pour créer des APIs robustes." },
  { title: "Passionné par l'UI/UX", icon: <Paintbrush className="w-10 h-10 text-accent" />, desc: "Créer des interfaces utilisateur attrayantes et fonctionnelles est ma priorité." },
];

const About = () => {
  return (
    <section id="About" className="py-24 px-6 bg-base-200/50">
      <Title title="À propos" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.img
          src={img}
          alt="Lucdev"
          className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />

        <div className="space-y-8">
          {aboutSections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex items-start gap-6 bg-base-100 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="p-4 bg-base-200 rounded-xl">{section.icon}</div>
              <div>
                <h3 className="text-2xl font-bold mb-3">{section.title}</h3>
                <p className="text-base-content/80 text-lg">{section.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
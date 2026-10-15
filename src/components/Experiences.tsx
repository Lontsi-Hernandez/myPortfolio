import Title from "./Title";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

import imgJS from "../assets/techno/js.png";
import imgREACT from "../assets/techno/react.png";
import python from "../assets/techno/python.png";

import imgNODE from "../assets/techno/nodejs.svg";
import imgTYPE from "../assets/techno/typescript.svg";
import imgTAILWIND from "../assets/techno/tailwind.png";
import imgPRISMA from "../assets/techno/csharp.svg";
import flutter from "../assets/techno/flutter.png";
import php from "../assets/techno/php.png";

import logoShlife from "../assets/companies/shlife.png";
import foracImage from "../myImage/image.png";

const skills = [
    { id: 1, name: "Python", image: python },
    
    { id: 3, name: "JavaScript", image: imgJS },
    { id: 4, name: "React", image: imgREACT },
    { id: 5, name: "Node.js", image: imgNODE },
    { id: 6, name: "Tailwind CSS", image: imgTAILWIND },
    { id: 7, name: "TypeScript", image: imgTYPE },
    // { id: 8, name: "Next.js", image: imgNEXT },
    { id: 9, name: "Csharp", image: imgPRISMA },
    { id: 10, name: "Flutter", image: flutter },
     { id: 11, name: "Php", image: php },
];

const experiences = [
  {
    id: 1,
    role: "Développeur Fullstack",
    company: "FORAC, Québec city, Québec",
    period: "Janvier 2026 — Mai 2026",
    image: foracImage,
    description: [
      "Amélioration et refactorisation du code de l'application FORAC_ID;",
      "Conception des interfaces de l'application GFQ_forestière;",
      "Génération des pipelines des projets et vérification des tests;",
      "Développement et intégration d'API REST",
    ],
    skills: ["Python", "React", "Node.js", "TypeScript"],
  },
  {
    id: 2,
    role: "Développeur Fullstack (stagiaire)",
    company: "Shilfe SAS - Cameroun",
    period: "2023",
    image: logoShlife,
    description: [
      "Développement d'applications web avec Flutter et PHP.js",
      "Creation des tests unitaires et fonctionnels",
      "Collaboration avec l'équipe design",
    ],
    skills: ["PHP", "Flutter", "Tailwind CSS"],
  },
  // {
  //   id: 2,
  //   role: "Développeur Frontend",
  //   company: "WebAgency",
  //   period: "2022 - 2023",
  //   image: meta,
  //   description: [
  //     "Création d'interfaces responsives avec Tailwind CSS",
  //     "Optimisation des performances web",
  //     "Tests unitaires avec Jest",
  //   ],
  //   skills: ["React", "Tailwind CSS", "JavaScript"],
  // },
  // {
  //   id: 3,
  //   role: "Développeur Web Junior",
  //   company: "Freelance",
  //   period: "2021 - 2022",
  //   image: amazon,
  //   description: [
  //     "Création de sites web statiques et dynamiques",
  //     "Intégration de designs Figma en code",
  //     "Support client et maintenance",
  //   ],
  //   skills: ["HTML", "CSS", "JavaScript"],
  // },
];

const Experiences = () => {
  return (
    <section id="Experiences" className="py-20 px-6">
      <Title title="  Compétences & Expériences" />

      <div className="max-w-6xl mx-auto">
        {/* Compétences */}
        <div className="mb-16">
       
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 md:grid-cols-5 gap-6"
          >
            {skills.map((skill, i) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.15, rotate: 5 }}
                className="text-center"
              >
                <div className="w-24 h-24 p-3 rounded-full border-4 border-accent shadow-lg bg-base-100 mx-auto flex items-center justify-center hover:shadow-accent/50 hover:shadow-2xl transition-all">
                  <img src={skill.image} alt={skill.name} className="w-16 h-16 object-contain" />
                </div>
                <p className="mt-3 font-medium text-sm">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Expériences pro */}
        <div>
          
          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-base-200 to-base-300 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-accent/20"
              >
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
                  <img src={exp.image} alt={exp.company} className="w-16 h-16 rounded-xl shadow-md object-cover" />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-accent">{exp.role}</h3>
                    <p className="text-base-content/70 font-medium">{exp.company}</p>
                    <p className="text-sm text-base-content/60">{exp.period}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6 text-base-content/90">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-accent mt-1">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, idx) => (
                    <span key={idx} className="badge badge-accent badge-outline">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/Lontsi-Hernandez"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent btn-lg gap-2"
          >
            <Github className="w-5 h-5" />
            Voir mes projets GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Experiences;
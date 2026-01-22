import Title from "./Title"

import img1 from '../assets/projects/myteams.png';
import img2 from '../assets/projects/locomotiv.png';

import { Github, Video } from "lucide-react";


const projects = [
    {
        id: 1,
        title: 'Application de gestion d\'équipe de soccer',
        description: 'Application web permettant aux entraîneurs de gérer les membres de leur équipe de soccer, de planifier des entraînements et de suivre les performances des joueurs.',
        technologies: ['React', 'Python', 'Tailwind CSS'],
        demoLink: 'https://youtu.be/d9rBVC-0axg',
        repoLink: 'https://github.com/AMADOUBass/Projet_App_Web_Bassoum_Kouyate_Hernandez-Backend/tree/main',
        image: img1,
    },
    {
        id: 2,
        title: 'Application de gestion de transports ferroviaires',
        description: 'Application desktop pour la gestion des horaires, des itinéraires et du suivi des trains, offrant une interface conviviale pour les opérateurs ferroviaires et les passagers.',
        technologies: ['Csharp'],
        demoLink: '',
        repoLink: 'https://github.com/Amadou2400648/Locomotiv',
        image: img2,
    },

];

const Projects = () => {
    return (
        <div className="mt-10" id="Projects">
            <Title title="Mes Projets" />
            <div className="grid md:grid-cols-3 gap-4">
                {projects.map((project) => (
                    <div key={project.id} className="bg-base-300 p-5 h-fit rounded-xl shadow-lg ">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full rounded-xl h-56 object-cover"
                        />
                        <div>
                            <h1 className="my-2 font-bold">
                                {project.title}
                            </h1>
                            <p className="text-sm">{project.description}</p>

                        </div>
                        <div className="flex flex-wrap gap-2 my-3">
                            {project.technologies.map((tech) => (
                                <span className="badge badge-accent badge-sm">
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex">
                            <a className="btn btn-accent w-2/3" href={project.demoLink}>
                                Demo
                                <Video className="w-4" />
                            </a>

                            <a className="btn btn-neutral w-1/3 ml-2" href={project.repoLink}>
                                <Github className="w-4" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Projects

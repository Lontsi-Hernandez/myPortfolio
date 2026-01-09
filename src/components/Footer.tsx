// Footer.tsx
import { Container, Twitter, Youtube, Facebook, Github } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-base-300 py-12 mt-20">
      <div className="max-w-7xl mx-auto text-center space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10 9-3 3 3 3"/><path d="m14 15 3-3-3-3"/><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg>
          <p className="text-2xl font-bold">
            HL<span className="text-accent">DEV</span>
          </p>
          <p className="text-base-content/70 mt-2">
            Copyright © {new Date().getFullYear()} - Tous droits réservés
          </p>
        </motion.div>

        <nav className="flex justify-center gap-8">
          {[
            { icon: <Twitter className="w-6 h-6" />, link: "https://twitter.com" },
            { icon: <Github className="w-6 h-6" />, link: "https://github.com" },
            { icon: <Youtube className="w-6 h-6" />, link: "https://youtube.com" },
            { icon: <Facebook className="w-6 h-6" />, link: "https://facebook.com" },
          ].map((social, i) => (
            <motion.a
              key={i}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="text-base-content hover:text-accent transition-colors"
            >
              {social.icon}
            </motion.a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
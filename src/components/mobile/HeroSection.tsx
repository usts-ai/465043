import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Fond avec effet de parallaxe */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 to-blue-800/90 z-10"></div>
        <motion.div 
          className="absolute inset-0 opacity-30"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          style={{ 
            backgroundImage: `url(https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)`, 
            backgroundSize: 'cover', 
            backgroundPosition: 'center' 
          }}
        >
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block px-4 py-1 rounded-full bg-blue-400/20 text-blue-200 font-medium text-sm mb-6">
                Développeur Freelance Mobile
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                <span className="block mb-2">Transformez votre</span>
                <motion.span 
                  className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-400"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                >
                  Site Web en Application Mobile
                </motion.span>
              </h1>
              <p className="text-blue-100 text-lg md:text-xl mb-8 max-w-lg mx-auto md:mx-0">
                Créez une expérience mobile native exceptionnelle pour vos utilisateurs avec des applications performantes, sécurisées et intuitives.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button 
                  variant="primary" 
                  size="lg"
                >
                  Démarrer un Projet
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white/80 text-white/80 hover:bg-white/10"
                >
                  Explorer mes Services
                </Button>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="relative">
              {/* Téléphone principal */}
              <motion.div
                className="relative z-20 mx-auto"
                animate={{ 
                  y: [0, -15, 0],
                }}
                transition={{ 
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut"
                }}
              >
                <img 
                  src="https://images.pexels.com/photos/193004/pexels-photo-193004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Application Mobile" 
                  className="w-72 h-auto rounded-3xl shadow-2xl mx-auto"
                />
              </motion.div>
              
              {/* Téléphone secondaire */}
              <motion.div
                className="absolute bottom-10 -left-10 z-10 hidden lg:block"
                animate={{ 
                  y: [0, -12, 0],
                }}
                transition={{ 
                  repeat: Infinity,
                  duration: 3.5,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <img 
                  src="https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Application Mobile" 
                  className="w-48 h-auto rounded-3xl shadow-xl"
                />
              </motion.div>
              
              {/* Éléments décoratifs */}
              <div className="absolute -top-10 -right-10 h-40 w-40 bg-blue-400/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-5 -left-5 h-40 w-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
            </div>
          </motion.div>
        </div>
        
        {/* Indicateur de défilement */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-8 h-12 rounded-full border-2 border-white/50 flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-3 bg-white/80 rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

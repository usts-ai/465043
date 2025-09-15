import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { projectsData } from '../../data/mockData';
import ProgressBar from '../ui/ProgressBar';

const PortfolioSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState(projectsData[0].id);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const imageUrls = [
    "https://images.pexels.com/photos/3182833/pexels-photo-3182833.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/6693921/pexels-photo-6693921.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/6457569/pexels-photo-6457569.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/6476254/pexels-photo-6476254.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Projets Réalisés
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-lg">
            Des applications mobiles sur mesure pour répondre aux besoins spécifiques de mes clients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image du projet actif */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-500/20 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
              <motion.img 
                src={imageUrls[(activeProject - 1) % imageUrls.length]}
                alt={projectsData.find(p => p.id === activeProject)?.name}
                className="rounded-2xl shadow-lg w-full object-cover h-[500px]"
                key={activeProject}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />

              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                <span className="font-medium text-indigo-600">
                  {projectsData.find(p => p.id === activeProject)?.status}
                </span>
              </div>

              <div className="absolute -bottom-5 -right-5 h-40 w-40 bg-blue-400/20 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -top-5 -left-5 h-40 w-40 bg-indigo-500/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </motion.div>

          {/* Liste des projets */}
          <div>
            <motion.div
              className="space-y-6"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {projectsData.map((project) => (
                <motion.div 
                  key={project.id}
                  variants={item}
                >
                  <Card 
                    className={`p-6 cursor-pointer transition-all ${
                      activeProject === project.id 
                        ? 'border-2 border-indigo-500 shadow-lg shadow-indigo-100' 
                        : 'opacity-80'
                    }`}
                    onClick={() => setActiveProject(project.id)}
                  >
                    <div className="flex flex-col">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                        <span className="text-sm text-gray-500">{project.client}</span>
                      </div>
                      
                      <p className="text-gray-600 mb-4">{project.description}</p>
                      
                      <ProgressBar 
                        value={project.progress} 
                        showValue={true}
                        height="h-2"
                        className="mb-4"
                      />

                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.technologies.map((tech, index) => (
                          <span 
                            key={index}
                            className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;

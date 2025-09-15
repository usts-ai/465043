import React from 'react';
import { motion } from 'framer-motion';
import { processSteps } from '../../data/mockData';

const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Mon Processus
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 text-lg">
            Une méthodologie éprouvée pour transformer vos idées en applications mobiles performantes
          </p>
        </motion.div>

        <div className="relative">
          {/* Ligne de connexion entre les étapes */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-600 transform -translate-x-1/2"></div>

          {processSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative flex flex-col lg:flex-row items-center mb-12 ${
                index % 2 === 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Point sur la timeline */}
              <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 z-10">
                <motion.div 
                  className="h-10 w-10 rounded-full bg-white border-4 border-indigo-500 flex items-center justify-center font-bold text-indigo-600"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, delay: index * 0.1 + 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {step.id}
                </motion.div>
              </div>

              <div className={`w-full lg:w-1/2 ${index % 2 === 0 ? 'lg:pl-12' : 'lg:pr-12'} p-6`}>
                <div className="flex items-center mb-4">
                  <div className="lg:hidden h-10 w-10 rounded-full bg-white border-4 border-indigo-500 flex items-center justify-center font-bold text-indigo-600 mr-4">
                    {step.id}
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">{step.title}</h3>
                </div>
                <p className="text-gray-600">{step.description}</p>
              </div>

              <motion.div 
                className={`w-full lg:w-1/2 p-6 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-sm h-full">
                  <div className="text-indigo-600 mb-4">
                    {/* Icônes différentes pour chaque étape du processus */}
                    {step.icon === 'analyse' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                    )}
                    {step.icon === 'design' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                    )}
                    {step.icon === 'development' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    )}
                    {step.icon === 'testing' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {step.icon === 'deployment' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    )}
                    {step.icon === 'support' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    {/* Contenu explicatif supplémentaire pour chaque étape */}
                    {step.icon === 'analyse' && (
                      <ul className="list-disc list-inside space-y-2">
                        <li>Définition des objectifs et du public cible</li>
                        <li>Analyse de la concurrence et des tendances</li>
                        <li>Établissement du cahier des charges détaillé</li>
                      </ul>
                    )}
                    {step.icon === 'design' && (
                      <ul className="list-disc list-inside space-y-2">
                        <li>Création de wireframes et maquettes UI</li>
                        <li>Validation du parcours utilisateur (UX)</li>
                        <li>Design adapté aux différentes tailles d'écran</li>
                      </ul>
                    )}
                    {step.icon === 'development' && (
                      <ul className="list-disc list-inside space-y-2">
                        <li>Développement frontend et backend</li>
                        <li>Intégration des API et services tiers</li>
                        <li>Versionning et documentation du code</li>
                      </ul>
                    )}
                    {step.icon === 'testing' && (
                      <ul className="list-disc list-inside space-y-2">
                        <li>Tests fonctionnels sur différents appareils</li>
                        <li>Tests de performance et de sécurité</li>
                        <li>Correction des bugs et optimisation</li>
                      </ul>
                    )}
                    {step.icon === 'deployment' && (
                      <ul className="list-disc list-inside space-y-2">
                        <li>Publication sur l'App Store et Google Play</li>
                        <li>Mise en place d'outils d'analytics</li>
                        <li>Formation à l'utilisation des outils admin</li>
                      </ul>
                    )}
                    {step.icon === 'support' && (
                      <ul className="list-disc list-inside space-y-2">
                        <li>Maintenance préventive et corrective</li>
                        <li>Mises à jour régulières</li>
                        <li>Ajout de nouvelles fonctionnalités</li>
                      </ul>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

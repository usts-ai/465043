import React from 'react';
import { motion } from 'framer-motion';
import ProgressBar from './ProgressBar';

interface SkillBarProps {
  name: string;
  level: number;
  delay?: number;
}

const SkillBar: React.FC<SkillBarProps> = ({ name, level, delay = 0 }) => {
  return (
    <motion.div 
      className="mb-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <ProgressBar 
        label={name} 
        value={level} 
        color="bg-gradient-to-r from-indigo-500 to-blue-600" 
        height="h-3"
      />
    </motion.div>
  );
};

export default SkillBar;

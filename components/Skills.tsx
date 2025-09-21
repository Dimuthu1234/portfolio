'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '@/lib/data';
import { useInView } from 'react-intersection-observer';

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10 w-full max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 lg:mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Skills Arsenal
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-400 px-2 sm:px-0">
            Mastery across the full technology spectrum
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {Object.entries(skills).map(([category, data], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <motion.div
                className={`tech-panel rounded-xl p-6 cursor-pointer transition-all ${
                  selectedSkill === category ? 'scale-105' : ''
                }`}
                onClick={() => setSelectedSkill(selectedSkill === category ? null : category)}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <motion.div
                      className="text-4xl"
                      animate={{ rotate: selectedSkill === category ? 360 : 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      {data.icon}
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white">{category}</h3>
                  </div>
                  <motion.div
                    className={`w-3 h-3 rounded-full bg-gradient-to-r ${data.color}`}
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-400">Proficiency</span>
                    <span className="text-sm text-cyan-400">{data.level}%</span>
                  </div>
                  <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${data.color} rounded-full relative`}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${data.level}%` } : {}}
                      transition={{ duration: 1, delay: index * 0.2 }}
                    >
                      <motion.div
                        className="absolute right-0 top-0 bottom-0 w-2 bg-white/50 rounded-full"
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    </motion.div>
                  </div>
                </div>

                <AnimatePresence>
                  {selectedSkill === category && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-white/10">
                        <div className="flex flex-wrap gap-2">
                          {data.items.map((item, i) => (
                            <motion.span
                              key={item}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: i * 0.05 }}
                              className="px-3 py-1 text-xs rounded-full glass-morphism text-cyan-300 border border-cyan-500/30"
                              whileHover={{ scale: 1.1 }}
                            >
                              {item}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-20 blur transition-opacity"
                />
              </motion.div>

              {selectedSkill === category && (
                <motion.div
                  className="absolute -z-10 inset-0 rounded-xl"
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(0, 255, 255, 0.5)',
                      '0 0 40px rgba(255, 0, 255, 0.5)',
                      '0 0 20px rgba(0, 255, 255, 0.5)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.div
            className="inline-block p-6 rounded-2xl glass-morphism"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-300 max-w-2xl">
              Always exploring new technologies and frameworks to stay at the cutting edge of development
            </p>
            <div className="flex justify-center mt-4 space-x-2">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 1,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
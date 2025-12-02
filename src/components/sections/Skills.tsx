'use client';

import { motion } from 'framer-motion';
import { Zap, Code2, Database, Cloud, Wrench, Palette } from 'lucide-react';
import { getSkillCategoryLabel } from '@/lib/utils';

interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  yearsOfExperience: number;
}

interface SkillsProps {
  skills: Skill[];
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  FRONTEND: Palette,
  BACKEND: Code2,
  DATABASE: Database,
  DEVOPS: Cloud,
  TOOLS: Wrench,
  LANGUAGES: Code2,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export function Skills({ skills }: SkillsProps) {
  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  // Sort skills within each category by proficiency
  Object.keys(groupedSkills).forEach((category) => {
    groupedSkills[category].sort((a, b) => b.proficiency - a.proficiency);
  });

  const categoryOrder = ['FRONTEND', 'BACKEND', 'DATABASE', 'DEVOPS', 'TOOLS'];

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-dark-900/30">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="container relative mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 mb-4">
            <Zap className="h-4 w-4" />
            Technical Expertise
          </span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto mt-4">
            A comprehensive toolkit built over 8+ years of professional development experience.
          </p>
        </motion.div>

        {/* Skills Grid by Category */}
        <div className="space-y-12">
          {categoryOrder.map(
            (category) =>
              groupedSkills[category] && (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-6 md:p-8"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    {categoryIcons[category] && (
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10">
                        {(() => {
                          const Icon = categoryIcons[category];
                          return <Icon className="h-5 w-5 text-primary-400" />;
                        })()}
                      </div>
                    )}
                    <h3 className="font-display text-lg font-semibold text-white">
                      {getSkillCategoryLabel(category)}
                    </h3>
                  </div>

                  {/* Skills */}
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {groupedSkills[category].map((skill) => (
                      <motion.div
                        key={skill.id}
                        variants={itemVariants}
                        className="group"
                      >
                        <div className="p-4 rounded-xl bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30 transition-all hover:bg-dark-800">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-medium text-white group-hover:text-primary-400 transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-sm text-dark-400">
                              {skill.yearsOfExperience}y exp
                            </span>
                          </div>

                          {/* Proficiency Bar */}
                          <div className="relative h-2 rounded-full bg-dark-700 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.proficiency}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                            />
                          </div>

                          {/* Proficiency Percentage */}
                          <div className="flex justify-end mt-2">
                            <span className="text-xs text-dark-500 font-mono">
                              {skill.proficiency}%
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              )
          )}
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
        >
          {[
            { label: 'Technologies', value: skills.length + '+' },
            { label: 'Years Experience', value: '8+' },
            { label: 'Projects Completed', value: '50+' },
            { label: 'Happy Clients', value: '30+' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-6 text-center"
            >
              <div className="font-display text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-dark-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


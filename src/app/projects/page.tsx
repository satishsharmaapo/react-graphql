'use client';

import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { motion, AnimatePresence } from 'framer-motion';
import { GET_PROJECTS } from '@/graphql/queries';
import { ExternalLink, Github, ArrowLeft, Folder, Filter } from 'lucide-react';
import Link from 'next/link';
import { getCategoryColor } from '@/lib/utils';

const categories = [
  { value: null, label: 'All Projects' },
  { value: 'FULLSTACK', label: 'Full Stack' },
  { value: 'FRONTEND', label: 'Frontend' },
  { value: 'BACKEND', label: 'Backend' },
  { value: 'DEVOPS', label: 'DevOps' },
  { value: 'AI_ML', label: 'AI/ML' },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data, loading, error } = useQuery(GET_PROJECTS, {
    variables: { category: selectedCategory },
  });

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Background */}
      <div className="fixed inset-0 dot-pattern opacity-20 pointer-events-none" />

      <div className="container relative mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 mb-4">
              <Folder className="h-4 w-4" />
              Portfolio
            </span>
            <h1 className="section-title">
              All <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-dark-400 max-w-2xl mt-4">
              A comprehensive collection of projects showcasing my expertise in various technologies and domains.
            </p>
          </motion.div>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4 text-dark-400">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Filter by Category</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === cat.value
                    ? 'bg-primary-500 text-white'
                    : 'bg-dark-800/50 text-dark-300 hover:bg-dark-800 hover:text-white border border-dark-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-20">
            <p className="text-red-400">Error loading projects. Please try again.</p>
          </div>
        )}

        {/* Projects Grid */}
        {data && (
          <motion.div
            layout
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {data.projects.map((project: any) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group"
                >
                  <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      {project.imageUrl ? (
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                          style={{ backgroundImage: `url(${project.imageUrl})` }}
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 to-accent-900/50" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold text-white ${getCategoryColor(
                            project.category
                          )}`}
                        >
                          {project.category.replace('_', '/')}
                        </span>
                      </div>

                      {/* Links */}
                      <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-dark-900/80 backdrop-blur text-dark-300 hover:text-white transition-colors"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-dark-900/80 backdrop-blur text-dark-300 hover:text-white transition-colors"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-dark-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech: string) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs font-medium rounded bg-dark-800 text-dark-400 border border-dark-700"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-0.5 text-xs font-medium rounded bg-primary-500/10 text-primary-400">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty State */}
        {data && data.projects.length === 0 && (
          <div className="text-center py-20">
            <Folder className="h-12 w-12 text-dark-600 mx-auto mb-4" />
            <p className="text-dark-400">No projects found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}


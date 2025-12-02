'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl?: string | null;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section className="relative py-24 md:py-32 bg-dark-900/30">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 mb-4">
            <Star className="h-4 w-4" />
            Testimonials
          </span>
          <h2 className="section-title">
            What People <span className="gradient-text">Say</span>
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto mt-4">
            Feedback from colleagues, clients, and team leads I've had the pleasure to work with.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 md:p-8 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="mb-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10">
                    <Quote className="h-5 w-5 text-primary-400" />
                  </div>
                </div>

                {/* Content */}
                <blockquote className="flex-1 mb-6">
                  <p className="text-dark-300 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-dark-700/50">
                  {testimonial.avatarUrl ? (
                    <div
                      className="h-12 w-12 rounded-full bg-cover bg-center border-2 border-primary-500/30"
                      style={{ backgroundImage: `url(${testimonial.avatarUrl})` }}
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-dark-400">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


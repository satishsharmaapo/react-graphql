'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart, Code2 } from 'lucide-react';

const socialLinks = [
  { href: 'https://github.com/satish-sharma', icon: Github, label: 'GitHub' },
  { href: 'https://linkedin.com/in/satish-sharma', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://twitter.com/satish_sharma', icon: Twitter, label: 'Twitter' },
  { href: 'mailto:satish.sharma@example.com', icon: Mail, label: 'Email' },
];

const quickLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-dark-800 bg-dark-950">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="container relative mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-500">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold">
                <span className="gradient-text">Satish Sharma</span>
              </span>
            </Link>
            <p className="text-sm text-dark-400 max-w-xs">
              Full Stack Developer specializing in React, Next.js, and GraphQL. 
              Building beautiful, scalable web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-dark-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Connect</h3>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-dark-800/50 text-dark-400 transition-colors hover:bg-primary-500/20 hover:text-primary-400"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={link.label}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-dark-500 flex items-center gap-1">
              © {new Date().getFullYear()} Satish Sharma. Built with
              <Heart className="h-4 w-4 text-primary-500 inline mx-1" />
              using Next.js & GraphQL
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-dark-600 font-mono">
                React • Next.js • GraphQL • TypeScript
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


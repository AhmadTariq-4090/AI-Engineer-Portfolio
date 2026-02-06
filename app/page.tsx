"use client";

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import InteractiveBackground from '@/components/InteractiveBackground';
import { projects } from '@/data/projects';
import { Mail, MapPin, Code2, Brain, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText('ahmadcipherai@gmail.com');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <main className="overflow-x-hidden relative">
            <InteractiveBackground />
            <Hero />

            {/* About Bento Grid */}
            <section className="py-24 px-6 max-w-7xl mx-auto" id="about">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl font-bold mb-12 gradient-text"
                >
                    About
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Stack Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="glass glass-hover p-8 md:col-span-2"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Code2 className="w-8 h-8 text-accent-blue" />
                            <h3 className="text-2xl font-bold">Tech Stack</h3>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {['Python', 'PyTorch', 'TensorFlow', 'n8n', 'LangChain', 'Next.js', 'Docker', 'React'].map((stack, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 * i }}
                                    className="px-4 py-2 bg-gradient-primary text-white rounded-lg font-medium"
                                >
                                    {stack}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Location Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="glass glass-hover p-8"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <MapPin className="w-8 h-8 text-accent-purple" />
                            <h3 className="text-2xl font-bold">Location</h3>
                        </div>
                        <p className="text-text-secondary text-lg">Islamabad, Pakistan</p>
                    </motion.div>

                    {/* Focus Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="glass glass-hover p-8 md:col-span-3"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Brain className="w-8 h-8 text-accent-blue" />
                            <h3 className="text-2xl font-bold">Current Focus</h3>
                        </div>
                        <p className="text-text-secondary text-lg">
                            Specializing in Generative AI, LLM Applications, Computer Vision, and Autonomous Agent Systems.
                            Passionate about building intelligent solutions that push the boundaries of what's possible.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-24 px-6 max-w-7xl mx-auto" id="projects">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl font-bold mb-12 gradient-text"
                >
                    Selected Work
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            title={project.title}
                            category={project.category}
                            desc={project.desc}
                            tech={project.tech}
                            index={index}
                        />
                    ))}
                </div>
            </section>

            {/* Contact Footer */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass p-12 text-center"
                >
                    <h2 className="text-4xl font-bold mb-6 gradient-text">Let's Build Together</h2>
                    <p className="text-text-secondary text-lg mb-8">
                        Interested in collaboration? Drop me a message.
                    </p>

                    <motion.button
                        onClick={copyEmail}
                        className="glass glass-hover px-4 md:px-6 py-3 inline-flex items-center gap-2 md:gap-3 border border-accent-blue flex-wrap justify-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Mail className="w-5 h-5 text-accent-blue flex-shrink-0" />
                        <span className="text-text-primary font-medium text-sm md:text-base break-all">ahmadcipherai@gmail.com</span>
                        {copied ? (
                            <Check className="w-5 h-5 text-green-500" />
                        ) : (
                            <Copy className="w-5 h-5 text-text-secondary" />
                        )}
                    </motion.button>

                    {copied && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-green-500 mt-4 text-sm"
                        >
                            Email copied to clipboard!
                        </motion.p>
                    )}
                </motion.div>

                <div className="text-center mt-12 text-text-secondary text-sm">
                    <p>© 2026 AI Engineer Portfolio. Built with Next.js & Framer Motion.</p>
                </div>
            </section>
        </main>
    );
}

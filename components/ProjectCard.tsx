"use client";

import { motion } from 'framer-motion';
import { useState } from 'react';

interface ProjectCardProps {
    title: string;
    category: string;
    desc: string;
    tech: string[];
    index: number;
}

export default function ProjectCard({ title, category, desc, tech, index }: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="glass glass-hover p-6 h-full flex flex-col justify-between cursor-pointer"
        >
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-sm text-accent-blue font-medium">{category}</span>
                    <motion.div
                        className="w-2 h-2 rounded-full bg-accent-purple"
                        animate={{ scale: isHovered ? 1.5 : 1 }}
                        transition={{ duration: 0.3 }}
                    />
                </div>

                <h3 className="text-2xl font-bold text-text-primary">{title}</h3>
                <p className="text-text-secondary leading-relaxed">{desc}</p>
            </div>

            <motion.div
                className="flex flex-wrap gap-2 mt-4"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                    opacity: isHovered ? 1 : 0,
                    height: isHovered ? 'auto' : 0
                }}
                transition={{ duration: 0.3 }}
            >
                {tech.map((t, i) => (
                    <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium bg-bg-secondary text-text-primary rounded-full border border-border-subtle"
                    >
                        {t}
                    </span>
                ))}
            </motion.div>
        </motion.div>
    );
}

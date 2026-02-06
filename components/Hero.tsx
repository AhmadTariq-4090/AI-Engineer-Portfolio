"use client";

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';

export default function Hero() {
    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="min-h-screen flex flex-col justify-center items-center relative grid-bg">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
                className="text-center space-y-8 px-6"
            >
                <motion.div
                    className="flex justify-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "backOut" }}
                >
                    <AnimatedLogo />
                </motion.div>

                <motion.h1
                    className="text-7xl md:text-9xl font-bold gradient-text tracking-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    Engineering Intelligence.
                </motion.h1>

                <motion.p
                    className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Building the brain of the future with Code, Vision, and Agents.
                </motion.p>

                <motion.button
                    onClick={scrollToProjects}
                    className="btn-primary mt-8 inline-flex items-center gap-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    View Work
                    <ArrowDown className="w-5 h-5 animate-bounce" />
                </motion.button>
            </motion.div>

            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
            >
                <div className="w-6 h-10 border-2 border-text-secondary rounded-full flex justify-center p-2">
                    <motion.div
                        className="w-1.5 h-1.5 bg-accent-blue rounded-full"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>
        </section>
    );
}

"use client";

import { motion } from 'framer-motion';

export default function AnimatedLogo() {
    return (
        <div className="relative w-24 h-24 md:w-32 md:h-32 mb-8 md:mb-12">
            {/* Outer rotating ring */}
            <motion.div
                className="absolute inset-0 rounded-full border-2 border-accent-blue opacity-30"
                animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                }}
            />

            {/* Middle rotating ring */}
            <motion.div
                className="absolute inset-2 rounded-full border-2 border-accent-purple opacity-40"
                animate={{
                    rotate: -360,
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                }}
            />

            {/* Inner glowing core */}
            <motion.div
                className="absolute inset-4 rounded-full bg-gradient-primary opacity-80"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Center AI symbol */}
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: "backOut" }}
                >
                    {/* AI Brain Icon */}
                    <motion.path
                        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                        fill="white"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />
                    <motion.circle
                        cx="8"
                        cy="10"
                        r="1.5"
                        fill="white"
                        animate={{
                            scale: [1, 1.3, 1],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.circle
                        cx="16"
                        cy="10"
                        r="1.5"
                        fill="white"
                        animate={{
                            scale: [1, 1.3, 1],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.5,
                        }}
                    />
                    <motion.path
                        d="M12 14c-2.33 0-4.32 1.45-5.12 3.5h1.67c.69-1.19 1.97-2 3.45-2s2.75.81 3.45 2h1.67c-.8-2.05-2.79-3.5-5.12-3.5z"
                        fill="white"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.5 }}
                    />
                </motion.svg>
            </div>

            {/* Orbital particles */}
            {[0, 1, 2, 3].map((i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-accent-blue"
                    style={{
                        top: '50%',
                        left: '50%',
                    }}
                    animate={{
                        x: [0, Math.cos((i * Math.PI) / 2) * 60, 0],
                        y: [0, Math.sin((i * Math.PI) / 2) * 60, 0],
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.5,
                    }}
                />
            ))}

            {/* Pulsing glow effect */}
            <motion.div
                className="absolute inset-0 rounded-full blur-xl opacity-50"
                style={{
                    background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)',
                }}
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}

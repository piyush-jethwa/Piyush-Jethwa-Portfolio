"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { HiChip, HiSparkles, HiCode, HiDatabase, HiCube } from 'react-icons/hi';
import { Badge } from "@/components/ui/badge";
import { cn } from '@/lib/utils';
import { config } from '@/config';

const containerAnimation = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: [0.23, 1, 0.32, 1]
        }
    }
};

const SkillCard = ({ skill, bgClass }) => {
    const colorMap = {
        'bg-blue-500/10': 'border-blue-500/50 hover:border-blue-500',
        'bg-purple-500/10': 'border-purple-500/50 hover:border-purple-500',
        'bg-emerald-500/10': 'border-emerald-500/50 hover:border-emerald-500',
        'bg-orange-500/10': 'border-orange-500/50 hover:border-orange-500',
        'bg-cyan-500/10': 'border-cyan-500/50 hover:border-cyan-500',
        'bg-pink-500/10': 'border-pink-500/50 hover:border-pink-500'
    };

    return (
        <motion.div
            variants={itemAnimation}
            className="relative"
        >
            <div className={cn(
                "relative h-full px-4 py-3 rounded-lg border transition-all duration-300",
                "bg-zinc-900/50 hover:bg-zinc-800/50",
                colorMap[bgClass] || 'border-zinc-800/50 hover:border-zinc-700/50'
            )}>
                <h3 className="text-sm font-medium text-primary/90">
                    {skill.name}
                </h3>
            </div>
        </motion.div>
    );
};

const CategorySection = ({ category }) => (
    <div className="space-y-6">
        <div className="flex items-center gap-3">
            <div className={cn("p-2.5 rounded-xl", category.bgClass)}>
                <HiCode className={cn("w-5 h-5", category.iconClass)} />
            </div>
            <div>
                <h3 className="text-xl font-semibold text-primary">{category.title}</h3>
                <p className="text-sm text-muted-foreground">{category.description}</p>
            </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {category.skills.map((skill, idx) => (
                <SkillCard key={idx} skill={skill} bgClass={category.bgClass} />
            ))}
        </div>
    </div>
);

const SkillsSection = () => {
    const skills = config.skills;

    return (
        <section className="py-24" id="skills">
            <div className="container mx-auto px-6">
                <motion.div
                    variants={containerAnimation}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="space-y-16"
                >
                    <div className="max-w-2xl mx-auto text-center space-y-6">
                        <motion.div
                            variants={itemAnimation}
                            className="inline-flex items-center space-x-2 bg-secondary/10 border-[1.8px] border-zinc-900/70 px-4 py-2 rounded-full text-primary backdrop-blur-sm"
                        >
                            <HiChip className="w-5 h-5 text-primary" />
                            <span className="text-sm font-medium text-primary">
                                Skills & Technologies
                            </span>
                        </motion.div>

                        <motion.div variants={itemAnimation} className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-bold text-primary">
                                Technical Proficiency
                            </h2>
                            <p className="text-lg text-muted-foreground">
                                A comprehensive overview of my technical expertise across various
                                development domains and tools.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        variants={containerAnimation}
                        className="space-y-16"
                    >
                        {skills.map((category, index) => (
                            <CategorySection key={index} category={category} />
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default SkillsSection;
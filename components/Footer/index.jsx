"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { config } from '@/config';
import Link from 'next/link';

const Footer = () => {
    return (
        <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="py-8 sm:py-12 border-t border-secondary/20 flex items-center justify-center"
        >
            <div className="text-center px-4 w-full max-w-4xl mx-auto space-y-4">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                    <a href="mailto:piyushjethwa727@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        piyushjethwa727@gmail.com
                    </a>
                    <span className="hidden sm:inline text-muted-foreground">•</span>
                    <a href="https://github.com/piyush-jethwa" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        GitHub
                    </a>
                    <span className="hidden sm:inline text-muted-foreground">•</span>
                    <a href="https://www.linkedin.com/in/Piyush-Jethwa" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        LinkedIn
                    </a>
                </div>
                <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">
                    <span>© {new Date().getFullYear()} {config.developer.name}</span>
                </div>
            </div>
        </motion.footer>
    );
};

export default Footer;

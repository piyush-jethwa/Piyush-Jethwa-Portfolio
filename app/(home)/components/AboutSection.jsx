"use client"
import React from "react";
import { motion } from "framer-motion";
import { config } from "@/config";

const containerAnimation = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

const itemAnimation = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const AboutSection = () => {
  const { bio, name } = config.developer;

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          variants={containerAnimation}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-6 text-center"
        >
          <motion.h2
            variants={itemAnimation}
            className="text-3xl md:text-4xl font-bold text-primary"
          >
            About {name}
          </motion.h2>

          <motion.p
            variants={itemAnimation}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            {bio}
          </motion.p>

          <motion.div
            variants={itemAnimation}
            className="mt-8 pt-8 border-t border-zinc-800/50 space-y-4"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-left">
                <h3 className="text-sm font-semibold text-primary/70 uppercase tracking-wider mb-2">Education</h3>
                <p className="text-base font-medium text-white">B.Tech in Computer Science</p>
                <p className="text-sm text-muted-foreground">Dr. Babasaheb Ambedkar Technological University</p>
                <p className="text-xs text-muted-foreground mt-2">Expected Graduation: May 2026 | CGPA: 7.02</p>
              </div>
              <div className="text-left">
                <h3 className="text-sm font-semibold text-primary/70 uppercase tracking-wider mb-2">Experience</h3>
                <p className="text-base font-medium text-white">Data Science Intern</p>
                <p className="text-sm text-muted-foreground">YBI Foundation</p>
                <p className="text-xs text-muted-foreground mt-2">Aug 2024 – Nov 2024</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

"use client";

import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { fadeInUp } from "@/animations/scroll-animations";
import { HERO_LOCATION, HERO_NAME } from "@/constants/hero-constants";

export const AboutBio: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.7 }}
      className="glass gradient-border p-8 md:p-10 lg:col-span-7"
    >
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-400">
        Who I Am
      </p>
      <h3 className="mb-4 text-2xl font-bold md:text-3xl">
        {HERO_NAME} · {HERO_LOCATION}
      </h3>
      <p className="text-base leading-relaxed text-neutral-300 md:text-lg">
        I&apos;m a second-year{" "}
        <span className="font-semibold text-white">B.Tech AI/ML student</span>{" "}
        at Polaris School of Technology and a full-stack developer with hands-on
        experience building and shipping real products—from an AI-powered
        financial health platform to a habit-tracking mobile app.
      </p>
      <p className="mt-4 leading-relaxed text-neutral-400">
        Comfortable across the stack with{" "}
        <span className="text-white">React, FastAPI, and PostgreSQL</span>, and
        currently building an{" "}
        <span className="text-white">AI-assisted video editor with FFmpeg</span>
        . Seeking a software/AI internship to contribute to production-level
        work.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#contact" className="btn-primary">
          <span>Get in touch</span>
          <span aria-hidden>→</span>
        </a>
        <a href="#work" className="btn-ghost">
          <span>See past work</span>
        </a>
      </div>
    </motion.div>
  );
};

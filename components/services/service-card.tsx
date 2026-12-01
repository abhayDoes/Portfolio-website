"use client";

import { useRef, type FC } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  SERVICE_ACCENTS,
  STACK_OFFSET_REM,
  STACK_SCALE_STEP,
} from "@/constants/services-ui-constants";
import { formatCounter, padIndex } from "@/helpers/format-helpers";
import { type ServiceCardProps } from "@/types/services-types";
import { ServiceBullets } from "./service-bullets";
import { ServiceCta } from "./service-cta";
import { TechLogo } from "./tech-logo";

export const ServiceCard: FC<ServiceCardProps> = ({
  service,
  index,
  total,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1 - (total - index) * STACK_SCALE_STEP]
  );
  const opacity = useTransform(scrollYProgress, [0.6, 1], [1, 0.7]);

  return (
    <div
      ref={ref}
      className="sticky"
      style={{ top: `calc(8rem + ${index * STACK_OFFSET_REM}rem)` }}
    >
      <motion.article
        style={{ scale, opacity }}
        className="relative min-h-[78vh] overflow-hidden rounded-3xl border border-white/10 bg-midnight"
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br opacity-30 ${
            SERVICE_ACCENTS[index % SERVICE_ACCENTS.length]
          }`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.10),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(0,0,0,0.5),transparent_45%)]" />

        <div className="relative flex min-h-[78vh] flex-col justify-between gap-8 p-8 md:p-12 lg:p-16">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.4em] text-white/60">
                  Skill {formatCounter(index, total)}
                </span>
                <span className="block h-px w-12 bg-white/30" />
              </div>

              <h3 className="mt-5 text-3xl font-bold leading-[1.05] tracking-tight text-white md:text-5xl">
                {service.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
                {service.description}
              </p>
            </div>

            <span className="hidden text-[6rem] font-black leading-none tracking-tighter text-white/10 sm:block md:text-[8.5rem]">
              {padIndex(index + 1)}
            </span>
          </div>

          {service.techs && service.techs.length > 0 ? (
            <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center py-2">
              <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-white/50">
                Tech Stack
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                {service.techs.map((tech, techIndex) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.35, delay: techIndex * 0.04 }}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 backdrop-blur-md transition-colors hover:border-mint/50 hover:bg-white/[0.1]"
                  >
                    <TechLogo icon={tech.icon} className="h-6 w-6 shrink-0" />
                    <span className="text-sm font-medium text-white md:text-base">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <ServiceBullets bullets={service.bullets} />
          )}

          <div>
            <ServiceCta />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
      </motion.article>
    </div>
  );
};

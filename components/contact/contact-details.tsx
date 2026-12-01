"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { revealProps } from "@/animations/scroll-animations";
import {
  CONTACT_EMAIL,
  HERO_LOCATION,
} from "@/constants/portfolio-constants";
import { ContactInfoCard } from "./contact-info-card";

export const ContactDetails: FC = () => (
  <motion.div {...revealProps()} className="lg:col-span-5">
    <p className="text-eyebrow">Let&apos;s Connect</p>
    <h2 className="text-heading mt-3">
      Want to connect? <br />
      <span className="text-gradient">Let&apos;s talk.</span>
    </h2>
    <p className="mt-4 leading-relaxed text-neutral-400">
      Open to software &amp; AI internships, technical collaborations,
      hackathons, or just a quick chat about tech. Drop me a line and I&apos;ll
      get back within 24 hours.
    </p>

    <div className="mt-8 space-y-4">
      <ContactInfoCard
        icon="✉"
        label="Email"
        value={CONTACT_EMAIL}
        href={`mailto:${CONTACT_EMAIL}`}
        gradient="from-coral/30 to-lavender/30"
      />
      <ContactInfoCard
        icon="⌖"
        label="Based In"
        value={`${HERO_LOCATION} · Open to internships & remote roles`}
        gradient="from-aqua/30 to-mint/30"
      />
      <ContactInfoCard
        icon="⏱"
        label="Response Time"
        value="Usually within 24 hours"
        gradient="from-royal/30 to-fuchsia/30"
      />
    </div>
  </motion.div>
);

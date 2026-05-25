"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

const Hero = () => {
  useGSAP(() => {
    gsap.to(".hero-item", {
      y: 0,
      opacity: 1,
      ease: "power3.out",
      duration: 1.2,
      stagger: 0.16,
    });

    gsap.to(".hero-glow", {
      opacity: 1,
      scale: 1,
      ease: "power2.out",
      duration: 1.6,
    });
  });

  return (
    <header className="hero-panel relative w-full px-[2.5vw] text-center min-h-[74vh] text-secondary flex flex-col items-center justify-center overflow-hidden pt-32 pb-24 md:pb-32">
      <div className="hero-glow pointer-events-none absolute z-0 -top-28 left-[38%] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-indigo-500/35 blur-[130px] opacity-0 scale-90" />
      <div className="hero-glow pointer-events-none absolute z-0 -right-10 top-14 h-[460px] w-[460px] rounded-full bg-indigo-400/30 blur-[125px] opacity-0 scale-90" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <p className="hero-item mb-6 inline-flex rounded-full border border-terciary/60 bg-primary/70 px-4 py-1.5 text-xs md:text-sm uppercase tracking-[0.25em] text-secondary/75 opacity-0 translate-y-6">
          Director of Tech • AI Automation
        </p>

        <h1 className="hero-item text-5xl md:text-7xl lg:text-8xl xl:text-[9rem] font-semibold leading-[0.95] tracking-tight opacity-0 translate-y-6">
          Pedro Uzcátegui
        </h1>

        <h2 className="hero-item mt-3 text-2xl md:text-4xl lg:text-5xl font-medium opacity-0 translate-y-6">
          <span>Systems that think.</span>
          <span className="headline-gradient block font-bold">
            Automations that execute.
          </span>
        </h2>

        <p className="hero-item mx-auto mt-8 max-w-2xl text-base md:text-lg text-secondary/75 leading-relaxed opacity-0 translate-y-6">
          I design and ship AI-first products, n8n workflows, and practical
          software systems that remove operational bottlenecks.
        </p>

        <div className="hero-item mt-10 flex flex-wrap items-center justify-center gap-3 opacity-0 translate-y-6">
          <Link
            href="/n8n"
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-indigo-500"
          >
            Explore Workflows
          </Link>
          <Link
            href="/projects"
            className="surface-glass rounded-xl px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition-transform duration-300 hover:-translate-y-0.5"
          >
            View Projects
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Hero;

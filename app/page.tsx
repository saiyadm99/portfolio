"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DATA } from "@/lib/data";
import Navbar from "@/components/Navbar";
import ParticlesBG from "@/components/ParticlesBG";
import ProjectModal from "@/components/ProjectModal";
import Reveal from "@/components/Reveal";
import { Stagger, StaggerItem } from "@/components/Stagger";

import { motion, useScroll, useTransform } from "framer-motion";

import {
  Code2, Database, GitBranch, Layers, ShieldCheck, Terminal,
  Cpu, Globe, Server, ArrowRight, Mail, Github, Linkedin, MapPin
} from "lucide-react";

const ICON: Record<string, any> = {
  "Laravel": Server,
  "Node.js": Cpu,
  "Express": Layers,
  "REST APIs": Code2,
  "JWT Auth": ShieldCheck,
  "Next.js": Globe,
  "React": Code2,
  "Redux Toolkit": Layers,
  "Tailwind CSS": Layers,
  "MySQL": Database,
  "PostgreSQL": Database,
  "MongoDB": Database,
  "Git/GitHub": GitBranch,
  "Postman": Terminal,
  "Linux Basics": Terminal,
};

export default function Page(){
  const [theme, setTheme] = useState<"dark"|"light">("dark");
  const [open, setOpen] = useState<any>(null);

  // Scroll animation hooks
  const { scrollY, scrollYProgress } = useScroll();
  const heroAvatarY = useTransform(scrollY, [0, 700], [0, -22]);
  const heroAvatarScale = useTransform(scrollY, [0, 700], [1, 0.99]);

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as "dark"|"light") || "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);
	

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <main className="page">
      {/* Premium scroll progress bar */}
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />

      <ParticlesBG theme={theme} />
      <Navbar theme={theme} onToggle={toggleTheme} />

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="u-container hero__grid">
          <div className="hero__content">
            <Reveal>
              <div className="hero__kicker">Hey there!, I'm—</div>
            </Reveal>

            <Reveal delay={0.06} y={22}>
              <h1 className="hero__title">
                Saiyad <br /> <span className="hero__title__accent">Mohammad.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="hero__subtitle u-muted">
                <strong>{DATA.titleTop}</strong> {DATA.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
							<div className="hero__actions">
								<a className="btn btn--primary btn--icon" href="#projects">
									<span>View Projects</span>
									<ArrowRight size={18} />
								</a>

								<div className="hero__socials">
									<a className="btn btn--icon" href={`mailto:${DATA.email}`}>
										<Mail size={18} />
										<span>Email</span>
									</a>

									<a className="btn btn--icon" href={DATA.github} target="_blank" rel="noreferrer">
										<Github size={18} />
										<span>GitHub</span>
									</a>

									<a className="btn btn--icon" href={DATA.linkedin} target="_blank" rel="noreferrer">
										<Linkedin size={18} />
										<span>LinkedIn</span>
									</a>
								</div>
							</div>
						</Reveal>

            <Stagger className="hero__stats" delayChildren={0.22} staggerChildren={0.08} amount={0.6}>
              {DATA.stats.map(s => (
                <StaggerItem
                  key={s.label}
                  className="stat u-glass"
                  motionProps={{
                    whileHover: { y: -2 },
                    transition: { duration: 0.18 }
                  }}
                >
                  <div className="stat__value">{s.value}</div>
                  <div className="stat__label">{s.label}</div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <motion.div style={{ y: heroAvatarY, scale: heroAvatarScale }}>
						<div className="hero__avatar u-glass">
							<Reveal amount={0.7} className="hero__avatarInner">
								<Image src="/profile.jpg" alt={DATA.name} width={800} height={800} priority />
							</Reveal>
						</div>
					</motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="u-container">
          <Reveal>
            <h2 className="section__title">About Me</h2>
          </Reveal>

          <Stagger className="about__grid" delayChildren={0.08} staggerChildren={0.12}>
            <StaggerItem className="card u-glass">
              <p className="u-muted">{DATA.about[0]}</p>
              <p className="u-muted">{DATA.about[1]}</p>
            </StaggerItem>

            <StaggerItem className="card u-glass">
              <div className="card__title">Experience Snapshot</div>
              <div className="u-muted">
                • <strong>{DATA.experience.role}</strong><br />
                • {DATA.experience.company}<br />
                • {DATA.experience.time}<br />
                • {DATA.experience.stack}
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="u-container">
          <Reveal>
            <h2 className="section__title">Featured Projects</h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="projects__sub u-muted">
              A glimpse of real deployed work with production-style workflows.
            </div>
          </Reveal>

          <Stagger className="projects__grid" delayChildren={0.08} staggerChildren={0.08}>
            {DATA.projects.map((p) => (
              <StaggerItem
                key={p.id}
                as="article"
                className="project u-glass"
                motionProps={{
                  whileHover: { y: -4 },
                  transition: { duration: 0.18 }
                }}
              >
                <div className="project__thumb">
                  <Image src={p.image} alt={p.title} width={1400} height={800} />
                </div>

                <div className="project__body">
                  <div className="project__top">
                    <div>
                      <div className="project__title">{p.title}</div>
                      <div className="project__desc u-muted">{p.subtitle}</div>
                    </div>

                    <div className="project__tags">
                      {p.tags.slice(0, 4).map((t) => (
                        <span key={t} className="u-pill tag">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project__actions">
                    <a className="action" href={p.live} target="_blank" rel="noreferrer">Live</a>
                    <a className="action" href={p.code} target="_blank" rel="noreferrer">Code</a>
                    <button className="action" type="button" onClick={() => setOpen(p)}>Details</button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <div className="u-container">
          <Reveal>
            <h2 className="section__title">Experience</h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="card u-glass">
              <div className="exp__header">
                <div>
                  <div className="exp__title">
                    {DATA.experience.role} — {DATA.experience.company}
                  </div>
                  <div className="exp__stack u-muted">{DATA.experience.stack}</div>
                </div>
                <div className="exp__time u-muted">{DATA.experience.time}</div>
              </div>

              <ul className="exp__list">
                {DATA.experience.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <div className="u-container">
          <Reveal>
            <h2 className="section__title">Skills</h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="skills__sub u-muted">
              Backend-first mindset, but comfortable shipping full-stack features end-to-end.
            </div>
          </Reveal>

          <Stagger className="skills__grid" delayChildren={0.08} staggerChildren={0.08}>
            {DATA.skills.map((group) => (
              <StaggerItem key={group.group} className="card u-glass">
                <div className="card__title">{group.group}</div>

                <div className="skillset__items">
                  {group.items.map((s) => {
                    const Icon = ICON[s] || Code2;
                    return (
                      <motion.span
                        key={s}
                        className="u-pill skillchip"
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.18 }}
                      >
                        <Icon size={16} />
                        <span>{s}</span>
                      </motion.span>
                    );
                  })}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CP */}
      <section id="cp" className="section">
        <div className="u-container">
          <Reveal>
            <h2 className="section__title">Problem Solving & Competitive Programming</h2>
          </Reveal>

          <Stagger className="cp__grid" delayChildren={0.08} staggerChildren={0.12}>
            <StaggerItem className="card u-glass">
              <ul className="cp__bullets">
                {DATA.cp.bullets.map((t) => <li key={t}>{t}</li>)}
              </ul>

              <div className="cp__links">
                <a className="u-pill" href={DATA.cp.codeforces} target="_blank" rel="noreferrer">Codeforces</a>
                <a className="u-pill" href={DATA.cp.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
                <a className="u-pill" href={DATA.cp.icpcProfile} target="_blank" rel="noreferrer">ICPC Profile</a>
              </div>
            </StaggerItem>

            <StaggerItem className="card u-glass">
              <div className="card__title">Quick Stats</div>
              <div className="u-muted">
                • 700+ solved problems<br />
                • 3× ICPC regionals<br />
                • Focus: algorithms + optimization thinking
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="u-container">
          <Reveal>
            <h2 className="section__title">Keep In Touch</h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="contact__wrap u-glass">
              <div className="contact__meta u-muted">
								<div className="contact__item">
									<MapPin size={18} />
									<span>{DATA.location}</span>
								</div>

								<div className="contact__item">
									<Mail size={18} />
									<span>{DATA.email}</span>
								</div>
							</div>

              <div className="hero__actions">
                <a className="btn btn--primary" href={`mailto:${DATA.email}`}>Email Me</a>
                <a className="btn" href={DATA.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn" href={DATA.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                {/* <a className="btn" href={DATA.oldPortfolio} target="_blank" rel="noreferrer">Old Portfolio</a> */}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="footer">
              © {new Date().getFullYear()} {DATA.name}
              {/* © {new Date().getFullYear()} {DATA.name}. Built with Next.js + CSS. */}
            </div>
          </Reveal>
        </div>
      </section>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </main>
  );
}
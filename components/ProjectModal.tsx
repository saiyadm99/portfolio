"use client";

import { motion } from "framer-motion";

export default function ProjectModal({ project, onClose }: any){
  return (
    <motion.div
      className="modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        className="modal__panel u-glass"
        initial={{ scale: 0.96, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__top">
          <div>
            <div className="modal__title">{project.title}</div>
            <div className="modal__desc u-muted">{project.subtitle}</div>
          </div>
          <button className="u-pill" type="button" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="modal__bullets">
          {project.bullets.map((b: string) => (
            <div key={b} className="u-muted">• {b}</div>
          ))}
        </div>

        <div className="modal__actions">
          <a className="u-pill" href={project.live} target="_blank" rel="noreferrer">Live</a>
          <a className="u-pill" href={project.code} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </motion.div>
    </motion.div>
  );
}
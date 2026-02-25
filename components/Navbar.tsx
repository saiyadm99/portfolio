"use client";

import { Sun, Moon } from "lucide-react";

type Props = {
  theme: "dark" | "light";
  onToggle: () => void;
};

export default function Navbar({ theme, onToggle }: Props){
  const isLight = theme === "light";

  return (
    <header className="nav">
      <div className="u-container">
        <div className="nav__wrap u-glass">
					<a href="#hero">
						<div className="nav__brand"> 
							<span className="nav__accent">&#123;</span>
							<span> SM </span>
							<span className="nav__accent">&#125;</span>
						</div>
					</a>
          <nav className="nav__links" aria-label="Primary">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#cp">CP</a>
            <a href="#contact">Contact</a>

            <button className="u-pill nav__toggle" onClick={onToggle} type="button">
              {isLight ? <Moon size={16} /> : <Sun size={16} />}
              <span>{isLight ? "Dark" : "Light"}</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
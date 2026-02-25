"use client";

import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import type { Engine } from "tsparticles-engine";

type Props = { theme: "dark" | "light" };

export default function ParticlesBG({ theme }: Props){
  const isLight = theme === "light";

  return (
    <div className="particles" aria-hidden="true">
      <Particles
        init={async (engine: Engine) => {
          await loadFull(engine);
        }}
        options={{
          fullScreen: { enable: true, zIndex: 1 },
          fpsLimit: 60,
          detectRetina: true,
          particles: {
						number: { value: isLight ? 40 : 70, density: { enable: true, area: 800 } },
						color: { value: isLight ? "#475569" : "#ffffff" },
						opacity: { value: isLight ? 0.35 : 0.6 },
						size: { value: { min: 1.5, max: 3 } },
						move: { enable: true, speed: 0.9, outModes: { default: "out" } },
						links: { enable: true, distance: 140, color: isLight ? "#64748b" : "#ffffff", opacity: isLight ? 0.25 : 0.35, width: 1.2, },
					},
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" }, resize: true },
            modes: { repulse: { distance: 120, duration: 0.2 } },
          },
        }}
      />
    </div>
  );
}
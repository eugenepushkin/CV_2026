import { useEffect, useMemo, useState } from 'react';
import Particles from '@tsparticles/react';
import { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

function BackgroundParticles() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  const options = useMemo(
    () => ({
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      particles: {
        color: { value: '#64ffda' },
        links: {
          color: '#64ffda',
          distance: 130,
          enable: true,
          opacity: 0.16,
          width: 1,
        },
        move: { enable: true, speed: 0.8 },
        number: { value: 55, density: { enable: true, area: 900 } },
        opacity: { value: 0.28 },
        size: { value: { min: 1, max: 2.5 } },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'repulse' },
          resize: { enable: true },
        },
        modes: { repulse: { distance: 85, duration: 0.3 } },
      },
      detectRetina: true,
    }),
    [],
  );

  if (!ready) {
    return null;
  }

  return <Particles id="particles-bg" options={options} />;
}

export default BackgroundParticles;

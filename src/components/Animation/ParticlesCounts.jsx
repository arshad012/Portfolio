import { useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Particles from "./Particles";

export const ParticlesCounts = ({
  desktop = 2000,
  laptop = 3000,
  tablet = 4000,
  mobile = 5000,
}) => {
  const location = useLocation();
  const [ready, setReady] = useState(false);

  const getCount = () => {
    const width = window.innerWidth;
    if (width < 568) return mobile;
    if (width < 768) return tablet;
    if (width < 992) return laptop;
    return desktop;
  };

  const [count, setCount] = useState(getCount());

  useLayoutEffect(() => {
    setReady(false); // 👈 unmount particles

    const raf = requestAnimationFrame(() => {
      setCount(getCount());
      setReady(true); // 👈 mount AFTER layout is ready
    });
    window.scrollTo(0, 0);
    window.addEventListener("resize", () => setCount(getCount()));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", () => setCount(getCount()));
    };
  }, [location.pathname, desktop, laptop, tablet, mobile]);

  if (!ready) return null;

  return (
    <Particles
      key={location.pathname}
      particleColors={["#ffffff", "#ffffff"]}
      particleCount={count}
      particleSpread={10}
      speed={0.1}
      particleBaseSize={150}
      moveParticlesOnHover={false}
      alphaParticles={false}
      disableRotation={false}
    />
  );
};

import { ParticlesCounts } from "../components/Animation/ParticlesCounts";

export const PageWrapper = ({ children, particles, isHome = false }) => {
  return (
    <div className={`page-wrapper ${isHome ? "home-wrapper" : ""}`}>
      <div className="particles-bg">
        <ParticlesCounts {...particles} />
      </div>

      <main className="page-content">{children}</main>
    </div>
  );
};

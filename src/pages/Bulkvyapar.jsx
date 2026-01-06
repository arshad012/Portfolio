import "../styles/Company.css";
import { PageWrapper } from "../Layout/PageWrapper";
import { Particles } from "../components/Animation/ParticlesConfig";
import { BulkvyaparContent } from "../components/Bulkvyapar/BulkvyaparContent";
import { BulkvyaparListing } from "../components/Bulkvyapar/bulkvyaparListing";
import { Footer } from "../components/Footer/Footer";

export const Bulkvyapar = () => {
  return (
    <PageWrapper particles={Particles.bulkvyapar}>
      <section className="project-section">
        <div className="container">
          <div className="project-content">
            <BulkvyaparContent />
            <BulkvyaparListing />
          </div>
        </div>
      </section>
      <Footer />
    </PageWrapper>
  );
};

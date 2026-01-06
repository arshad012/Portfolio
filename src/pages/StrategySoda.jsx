import "../styles/Company.css";
import { PageWrapper } from "../Layout/PageWrapper";
import { Particles } from "../components/Animation/ParticlesConfig";
import { StrategySodaContent } from "../components/StrategySoda/StrategySodaContent";
import { StrategySodaListing } from "../components/StrategySoda/StrategySodaListing";
import { Footer } from "../components/Footer/Footer";

export const StrategySoda = () => {
  return (
    <PageWrapper particles={Particles.strategysoda}>
      <section class="project-section">
        <div class="container">
          <div class="project-content">
            <StrategySodaContent />
            <StrategySodaListing />
          </div>
        </div>
      </section>
      <Footer />
    </PageWrapper>
  );
};

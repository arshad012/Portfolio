import "../styles/Company.css";
import { PageWrapper } from "../Layout/PageWrapper";
import { Particles } from "../components/Animation/ParticlesConfig";
import { ReactjsContent } from "../components/Reactjs/ReactjsContent";
import { ReactjsListing } from "../components/Reactjs/ReactjsListing";
import { Footer } from "../components/Footer/Footer";

export const Reactjs = () => {
  return (
    <PageWrapper particles={Particles.react}>
      <section class="project-section">
        <div class="container">
          <div class="project-content">
            <ReactjsContent />
            <ReactjsListing />
          </div>
        </div>
      </section>
      <Footer />
    </PageWrapper>
  );
};

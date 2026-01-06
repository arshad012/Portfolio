import "../styles/Company.css";
import { PageWrapper } from "../Layout/PageWrapper";
import { Particles } from "../components/Animation/ParticlesConfig";
import { JavascriptContent } from "../components/Javascript/JavascriptContent";
import { JavascriptListing } from "../components/Javascript/JavascriptListing";
import { Footer } from "../components/Footer/Footer";

export const Javascript = () => {
  return (
    <PageWrapper particles={Particles.javascript}>
      <section class="project-section">
        <div class="container">
          <div class="project-content">
            <JavascriptContent />
            <JavascriptListing />
          </div>
        </div>
      </section>
      <Footer />
    </PageWrapper>
  );
};

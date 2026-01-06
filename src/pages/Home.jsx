import { PageWrapper } from "../Layout/PageWrapper";
import { Particles } from "../components/Animation/ParticlesConfig";
import { Header } from "../components/Header/Header";
import { Banner } from "../components/Banner/Banner";
import { About } from "../components/About/About";
import { Technology } from "../components/Technology/Technology";
import { Experience } from "../components/Experience/Experience";
import { Projects } from "../components/Projects/Projects";
import { Education } from "../components/Education/Education";
import { Certificate } from "../components/Certificate/Certificate";
import { Contact } from "../components/Contact/Contact";
import { Footer } from "../components/Footer/Footer";

export const Home = () => {
  return (
    <PageWrapper particles={Particles.home} isHome>
      <Header />
      <Banner />
      <About />
      <Technology />
      <Experience />
      <Projects />
      <Education />
      <Certificate />
      <Contact />
      <Footer />
    </PageWrapper>
  );
};

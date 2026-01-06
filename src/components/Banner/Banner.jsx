import "../../styles/Banner.css";
import { BannerLeftSide } from "./BannerLeftSide";
import { BannerRightSide } from "./BannerRightSide";

export const Banner = () => {
  return (
    <section className="banner-section" id="home">
      <div className="container">
        <div className="banner-content">
          <BannerLeftSide />
          <BannerRightSide />
        </div>
      </div>
    </section>
  );
};

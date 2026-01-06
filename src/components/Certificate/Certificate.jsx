import "../../styles/Certificate.css";
import { CertificateText } from "./CertificateText";
import { CertificateImage } from "./CertificateImage";

export const Certificate = () => {
  return (
    <section class="certifi-section">
      <div class="container">
        <CertificateText />
        <CertificateImage />
      </div>
    </section>
  );
};

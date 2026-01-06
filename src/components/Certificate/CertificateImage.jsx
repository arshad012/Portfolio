import { useEffect, useState, useRef } from "react";
import { CertificateAPI } from "../../api/CertificateAPI";

export const CertificateImage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const autoplayRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [popupImage, setPopupImage] = useState("");

  const total = CertificateAPI.length;

  const updateCarousel = (newIndex) => {
    if (isAnimating) return;
    setIsAnimating(true);

    const nextIndex = (newIndex + total) % total;
    setCurrentIndex(nextIndex);

    setTimeout(() => setIsAnimating(false), 800);
  };

  // Autoplay every 4 seconds
  useEffect(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
    autoplayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 4000);

    return () => {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    };
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + total) % total);
      }
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1 + total) % total);
      }
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [total]);

  // Helper: assign class names dynamically
  const getCardClass = (i) => {
    const total = CertificateAPI.length;
    const offset = (i - currentIndex + total) % total;

    if (offset === 0) return "card center";
    if (offset === 1) return "card right-1";
    if (offset === 2) return "card right-2";
    if (offset === total - 1) return "card left-1";
    if (offset === total - 2) return "card left-2";
    return "card hidden";
  };

  const handleCardClick = (i, imgSrc) => {
    const isCenter = i === currentIndex;
    if (isCenter) {
      setPopupImage(imgSrc);
      setIsModalOpen(true);
    } else {
      updateCarousel(i);
    }
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className="certify-container">
        <div className="carousel-container">
          <div className="carousel-track">
            {CertificateAPI.map((card, i) => (
              <div
                key={i}
                className={getCardClass(i)}
                onClick={() => handleCardClick(i, card.img)}
              >
                <img src={card.img} alt={card.name} />
              </div>
            ))}
          </div>
        </div>

        <div className="dots">
          {CertificateAPI.map((_, i) => (
            <div
              key={i}
              className={`dot ${i === currentIndex ? "active" : ""}`}
              onClick={() => updateCarousel(i)}
            ></div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="carousel-modal">
          <span className="close-button" onClick={closeModal}>
            &times;
          </span>
          <img src={popupImage} alt="certificate" />
        </div>
      )}
    </>
  );
};

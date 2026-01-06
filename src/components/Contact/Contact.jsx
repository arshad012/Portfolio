import "../../styles/Contact.css";
import { useState } from "react";
import { ContactDetail } from "./ContactDetail";
import { ContactForm } from "./ContactForm";

export const Contact = () => {
  const [popupOpen, setPopupOpen] = useState(false);

  const handleClose = () => {
    setPopupOpen(false);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-content">
          <ContactDetail />
          <ContactForm setPopupOpen={setPopupOpen} />
        </div>

        {popupOpen && (
          <div id="thankYouPopup" className="popup">
            <div className="popup-content">
              <img src="assets/images/others/thank.png" />
              <p>Thank you! Your message has been sent.</p>
              <button id="closePopup" onClick={handleClose}>
                Okay
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

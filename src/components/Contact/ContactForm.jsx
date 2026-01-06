import { useState } from "react";

export const ContactForm = ({ setPopupOpen }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(process.env.REACT_APP_KEY, {
        method: "POST",
        body: new FormData(e.target),
        headers: { Accept: "application/json" },
      });
      console.log(response);

      if (response.ok) {
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setPopupOpen(true);
      } else {
        alert("❌ Something went wrong. Please try again.");
      }
    } catch (error) {
      console.log("Error", error);
    }
  };

  return (
    <div className="contact-box" data-aos="fade-up">
      <form id="contactForm" onSubmit={handleSubmit}>
        <h2 className="heading">
          Contact <span>Me!</span>
        </h2>
        <div className="field-box">
          <input
            type="text"
            name="name"
            autoComplete="off"
            placeholder="Full Name"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            autoComplete="off"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="tel"
            name="phone"
            autoComplete="off"
            pattern="(\+91[-\s]?)?[0]?[6-9][0-9]{9}"
            placeholder="Phone Number"
            maxLength={10}
            required
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            type="text"
            name="subject"
            autoComplete="off"
            placeholder="Email Subject"
            required
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            autoComplete="new-password"
            placeholder="Your Message"
            required
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>
        <button type="submit" className="btn">
          Send Message
        </button>
      </form>
    </div>
  );
};

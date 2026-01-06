import NumberCount from "react-countup";

export const AboutRightSide = () => {
  return (
    <div className="right-content">
      <h2 data-aos="fade-up">About Me</h2>
      <p className="summary" data-aos="fade-up">
        I am a passionate UI Developer with a knack for creating stunning
        websites. I love to explore new technologies and implement them in my
        projects.
        {/* I aim to deliver websites that are both functional and engaging. */}
        <br />
        <br />
        My goal is to build user-friendly and efficient web applications that
        provide a great user experience. My work focuses on creating
        user-centered interfaces that not only look great but also perform
        smoothly across devices. I enjoy collaborating with designers and
        back-end developers to turn ideas into reality and I’m skilled at
        converting Figma designs into clean, responsive, pixel-perfect HTML
        layouts that match the intended visual design.
      </p>

      <div className="about-review">
        <div className="about-item" data-aos="fade-up">
          <h3>
            <NumberCount start={0} end={2} delay="4" suffix="+"></NumberCount>
          </h3>
          <p>Years of Experiences</p>
        </div>
        <div className="about-item" data-aos="fade-up">
          <h3>
            <NumberCount start={0} end={5} delay="4" suffix="+"></NumberCount>
          </h3>
          <p>Projects Completed</p>
        </div>
        <div className="about-item" data-aos="fade-up">
          <h3>
            <NumberCount start={10} end={23} delay="4" suffix="+"></NumberCount>
          </h3>
          <p>Websites Completed</p>
        </div>
      </div>
    </div>
  );
};

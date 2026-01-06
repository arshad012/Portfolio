export const StrategySoda = () => {
  const handleBtnStrategy = () => {
    window.open("https://strategysoda.com/", "_blank");
  };

  return (
    <div className="connecting-lines second">
      <div className="exp-box text-right" data-aos="fade-up">
        <h4>StrategySoda Marketing ( Web Development Intern )</h4>
        <span>Ghazibad, UP ( Feb 22 to Aug 22 )</span>
        <p>
          As a Web Development Intern at StrategySoda, I contributed to building
          and maintaining responsive, user-friendly websites for clients across
          diverse industries. I worked closely with the design and development
          teams to turn creative ideas into functional digital experiences.
        </p>
        <ul className="exp-listing">
          <li>
            Developed and styled web pages using HTML, CSS and Bootstrap,
            ensuring responsive design across devices.
          </li>
          <li>
            Collaborated with UI/UX designers to translate wireframes into
            working interfaces.
          </li>
          <li>
            Optimized website performance by improving code structure, load
            times, and accessibility.
          </li>
          <li>
            Gained hands-on experience in cross-browser compatibility,
            debugging, and version control.
          </li>
        </ul>
      </div>
      <div className="logo full">
        <div className="circle" data-aos="fade-up">
          <img
            src="assets/images/companyLogo/strategy.jpg"
            alt="StrategySoda"
            onClicl={handleBtnStrategy}
          />
        </div>
      </div>
    </div>
  );
};

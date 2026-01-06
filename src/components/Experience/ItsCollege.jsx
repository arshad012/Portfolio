export const ItsCollege = () => {
  const handleBtnIts = () => {
    window.open("http://www.its.edu.in/", "_blank");
  };

  return (
    <div className="connecting-lines">
      <div className="logo top">
        <div className="circle" data-aos="fade-up">
          <img
            src="assets/images/companyLogo/its.jpg"
            alt="ITS College"
            onClick={handleBtnIts}
          />
        </div>
      </div>
      <div className="exp-box" data-aos="fade-up">
        <h4>Online Examination Project ( College Project )</h4>
        <span>Ghazibad, UP ( 3 Students )</span>
        <p>
          For my college project, We developed an Online Examination System
          designed to streamline the process of conducting exams, grading, and
          generating reports. The system was built with a focus on user
          experience, accessibility, and performance.{" "}
        </p>
        <ul className="exp-listing">
          <li>
            Developed the front-end using HTML, CSS, JavaScript and Bootstrap
            for a user-friendly experience.
          </li>
          <li>
            Built the back-end using PHP for server-side logic and MySQL for
            database management.
          </li>
          <li>
            Focused on UI/UX design to ensure intuitive navigation and ease of
            use for both students and admins.
          </li>
          <li>
            Worked on form validation, timer functionality, and the integration
            of automatic grading algorithms.
          </li>
        </ul>
      </div>
    </div>
  );
};

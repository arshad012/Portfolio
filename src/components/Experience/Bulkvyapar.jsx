export const Bulkvyapar = () => {
  const handleBtnBulk = () => {
    window.open("https://bulkvyapar.com/", "_blank");
  };

  return (
    <div className="connecting-lines">
      <div className="logo bottom">
        <div className="circle" data-aos="fade-up">
            <img src="/assets/images/companyLogo/bulk.jpg" onClick={handleBtnBulk} alt="Bulkvyapar" />
        </div>
      </div>
      <div className="exp-box" data-aos="fade-up">
        <h4>Bulkvyapar Network Pvt. Ltd. ( UI Developer )</h4>
        <span>Sector 01, Noida ( Dec 22 to Feb 25 )</span>
        <p>
          As a UI Developer at BulkVyapar Network Pvt. Ltd., I was responsible
          for creating user-friendly, visually appealing web interfaces for our
          B2B platform. My focus was on delivering responsive designs and smooth
          interactions that enhanced user experience and aligned with the
          company’s business goals.
        </p>
        <ul className="exp-listing">
          <li>
            Designed and developed intuitive, responsive UI components using
            HTML, CSS, JavaScript and Bootstrap.
          </li>
          <li>
            Collaborated with cross-functional teams to build scalable and
            user-centric features, ensuring fast load times and smooth
            navigation.
          </li>
          <li>
            Implemented best practices in UI/UX design, focusing on consistency,
            accessibility, and mobile-first design principles.
          </li>
          <li>
            Focused on performance optimization with code-splitting, lazy
            loading, and other advanced techniques for faster page rendering.
          </li>
          <li>
            Developed and maintained the product catalog, supplier profiles and
            interfaces, optimizing user journeys for increased engagement.
          </li>
        </ul>
      </div>
    </div>
  );
};

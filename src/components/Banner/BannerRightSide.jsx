export const BannerRightSide = () => {
  const handleEmail = () => {
    window.location.href = "mailto:javedmohammad485@gmail.com";
  };

  return (
    <div className="right-content" data-aos="fade-up">
      <div className="banner-image">
        <div className="img-item">
          <img src="assets/images/others/javed.png" alt="Banner Image" />
          <h3>Someone Famous </h3>
          <h3 className="ui">UI Developer</h3>
          <button onClick={handleEmail} target="_blank">
            Hire Me
          </button>
        </div>
      </div>
    </div>
  );
};

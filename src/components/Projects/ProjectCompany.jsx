import { CompanyListAPI } from "../../api/CompanyListAPI";
import { CompanyModal } from "./CompanyModal";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import Slider from "react-slick";
import { useState } from "react";

const SamplePrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="control-btn" onClick={onClick}>
      <button className="prev">
        <IoIosArrowBack className="picon" />
      </button>
    </div>
  );
};

const SampleNextArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="control-btn" onClick={onClick}>
      <button className="next">
        <IoIosArrowForward className="picon" />
      </button>
    </div>
  );
};

export const ProjectCompany = () => {
  const [openModal, setOpenModal] = useState(false);
  const [company, setCompany] = useState(null);

  const settings = {
    infinite: true,
    speed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    // autoplay: true,
    // autoplaySpeed: 2000,
    prevArrow: <SamplePrevArrow />,
    nextArrow: <SampleNextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const handleOpenModal = (item) => {
    setCompany(item);
    setOpenModal(true);
  };

  return (
    <>
      <div className="project-container project_slider" data-aos="fade-up">
        <Slider {...settings}>
          {CompanyListAPI.map((item, index) => (
            <div key={index} className="project-box" data-aos="fade-up">
              <div className="project-img">
                <img src={item.img} alt={item.companyName} />
              </div>
              <div className="project-text">
                <h3>{item.companyName}</h3>
                <p>{item.companyBreif}</p>
                <button
                  type="button"
                  className="btn"
                  onClick={() => handleOpenModal(item)}
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <CompanyModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        company={company}
      />
    </>
  );
};

import { IoMdClose } from "react-icons/io";
import { Link } from "react-router-dom";

export const CompanyModal = (props) => {
  const { openModal, setOpenModal, company } = props;
  return (
    <>
      {openModal && company && (
        <section className="modalImg-section">
          <div className="modal">
            <div className="modal-content">
              <span className="close" onClick={() => setOpenModal(false)}>
                <IoMdClose className="icon" />
              </span>

              <div className="modal-body">
                <div className="modal-img">
                  <img src={company.img} alt={company.companyName} />
                </div>
                <div className="modal-text">
                  <h3>{company.companyName}</h3>
                  <p>{company.companyBreif}</p>
                  <ul>
                    {company.language?.map((lang, i) => (
                      <li key={i}>{lang}</li>
                    ))}
                    <li>
                      <Link to={company.pageLink}>Projects Link</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

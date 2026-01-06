import { useState, useEffect } from "react";
import BulkvyaparAPI from "../../api/BulkvyaparAPI.json";

export const BulkvyaparListing = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(BulkvyaparAPI.data);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="project-loader">
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div className="company-container ">
      {data.map((bulk, index) => (
        <div key={index} className="company-box" data-aos="fade-up">
          <div className="company-img">
            <img src={bulk.image} alt={bulk.name} />
          </div>
          <div className="company-text">
            <h3>{bulk.name}</h3>
            <p>{bulk.detail}</p>
            <ul>
              {bulk.tech?.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
              <li>
                <a href={bulk.link} target="_blank" rel="noopener noreferrer">
                  LIVE LINK
                </a>
              </li>
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

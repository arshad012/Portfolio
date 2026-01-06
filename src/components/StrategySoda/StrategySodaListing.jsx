import StrategySodaAPI from "../../api/StrategySodaAPI";
import { useState, useEffect } from "react";

export const StrategySodaListing = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(StrategySodaAPI.data);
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
      {data.map((strategy, index) => (
        <div key={index} className="company-box" data-aos="fade-up">
          <div className="company-img">
            <img src={strategy.image} alt={strategy.name} />
          </div>
          <div className="company-text">
            <h3>{strategy.name}</h3>
            <p>{strategy.detail}</p>
            <ul>
              {strategy.tech?.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
              <li>
                <a href={strategy.link} target="_blank" noopener noreferrer>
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

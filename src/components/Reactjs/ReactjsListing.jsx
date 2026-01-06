import ReactjsAPI from "../../api/ReactjsAPI.json";
import { useState, useEffect } from "react";

export const ReactjsListing = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(ReactjsAPI.data);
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
      {data.map((react, index) => (
        <div key={index} className="company-box" data-aos="fade-up">
          <div className="company-img">
            <img src={react.image} alt={react.name} />
          </div>
          <div className="company-text">
            <h3>{react.name}</h3>
            <p>{react.detail}</p>
            <ul>
              {react.tech?.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
              <li>
                <a href={react.link} target="_blank" noopener noreferrer>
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

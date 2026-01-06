import JavascriptAPI from "../../api/JavascriptAPI.json";
import { useState, useEffect } from "react";

export const JavascriptListing = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(JavascriptAPI.data);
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
      {data.map((javascript, index) => (
        <div key={index} className="company-box" data-aos="fade-up">
          <div className="company-img">
            <img src={javascript.image} alt={javascript.name} />
          </div>
          <div className="company-text">
            <h3>{javascript.name}</h3>
            <p>{javascript.detail}</p>
            <ul>
              {javascript.tech?.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
              <li>
                <a href={javascript.link} target="_blank" noopener noreferrer>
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

import { ReactTyped } from "react-typed";

export const Loader = () => {
  return (
    <div className="loader-container">
      <img
        src="/assets/images/svg/loader.svg"
        alt="Loading..."
        className="loader-gif"
      />
      <h1 className="typing-text">
        <ReactTyped
          strings={["PORTFOLIO"]}
          typeSpeed={200}
          backSpeed={100}
          showCursor={false}
          loop
        ></ReactTyped>
      </h1>
    </div>
  );
};

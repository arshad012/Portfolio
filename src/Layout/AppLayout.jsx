import { Outlet } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { Loader } from "../components/Loader/Loader";

export const AppLayout = () => {
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    if (document.readyState === "complete") {
      setLoader(false);
    } else {
      window.addEventListener("load", () => setLoader(false));
    }

    const timer = setTimeout(() => setLoader(false), 2500);

    return () => {
      window.removeEventListener("load", () => setLoader(false));
      clearTimeout(timer);
    };
  }, []);

  if (loader) return <Loader />;

  return (
    <main className="app-layout">
      <Outlet />
    </main>
  );
};

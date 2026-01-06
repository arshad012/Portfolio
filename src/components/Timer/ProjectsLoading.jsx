import { useEffect } from "react";

export const ProjectLoading = (setLoading, delay = 2000) => {
  useEffect(() => {
    const timeId = setTimeout(() => {
      setLoading(false);
    }, delay);

    return () => clearTimeout(timeId);
  }, [setLoading, delay]);
};

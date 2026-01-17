import { useEffect } from "react";

export const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} - Ebook Project`;
  }, [title]);

  return null;
};

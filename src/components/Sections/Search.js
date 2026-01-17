import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Search = () => {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate({
      pathname: "/products",
      search: value ? `?name=${encodeURIComponent(value)}` : "",
    });
  };
  return (
    <form
      className="flex items-center max-w-4xl mx-auto space-x-2 p-4"
      onSubmit={(e) => {
        e.preventDefault();
        handleSearch();
      }}
    >
      <input
        type="text"
        placeholder="Search book name..."
        className="px-3 py-2.5 w-full border rounded-md"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center shrink-0 text-white bg-brand bg-blue-600 hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs rounded-md w-10 h-10 focus:outline-none"
      >
        <svg
          className="w-5 h-5"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="2"
            d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
          />
        </svg>
        <span className="sr-only">Icon description</span>
      </button>
    </form>
  );
};

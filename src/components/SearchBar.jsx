import { useState } from "react";

export default function SearchBar({ onSearch, onLocate, loading }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearch(input.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading || !input.trim()}>
        Search
      </button>
      <button type="button" className="locate-btn" onClick={onLocate} disabled={loading}>
        📍
      </button>
    </form>
  );
}
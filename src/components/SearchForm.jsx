import { useState } from "react";
import { validateSearchQuery } from "../api/wikimedia.js";

export function SearchForm({ initialQuery = "", onSearch, loading }) {
  const [query, setQuery] = useState(initialQuery);
  const [validationError, setValidationError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const check = validateSearchQuery(query);
    if (!check.valid) {
      setValidationError(check.error);
      return;
    }
    setValidationError("");
    onSearch(check.query);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit} noValidate>
      <div className="search-row">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (validationError) setValidationError("");
          }}
          placeholder="Search Wikimedia Commons (e.g. aurora, ocean, architecture)"
          aria-label="Search images"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
      {validationError && (
        <p className="status status--error" role="alert">
          {validationError}
        </p>
      )}
    </form>
  );
}

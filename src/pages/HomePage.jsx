import { useEffect, useState } from "react";
import { searchWikimediaImages } from "../api/wikimedia.js";
import { SearchForm } from "../components/SearchForm.jsx";
import { ImageGrid } from "../components/ImageGrid.jsx";

export function HomePage({ onSave, savedIds }) {
  const [query, setQuery] = useState("mountain landscape");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      try {
        const items = await searchWikimediaImages(query, controller.signal);
        setImages(items);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Could not load images from Wikimedia Commons. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    load();
    return () => controller.abort();
  }, [query]);

  return (
    <section>
      <SearchForm initialQuery={query} onSearch={setQuery} loading={loading} />
      {loading && <p className="status status--loading">Loading images for “{query}”…</p>}
      {error && <p className="status status--error">{error}</p>}
      {!loading && !error && images.length === 0 && (
        <p className="status">No images found for “{query}”.</p>
      )}
      {!loading && !error && images.length > 0 && (
        <ImageGrid images={images} onSave={onSave} savedIds={savedIds} />
      )}
    </section>
  );
}
